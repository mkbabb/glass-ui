// probe.mjs <chromium|webkit> <out.json> [context,...]: the run-centring witness, read on
// the page built over each tree (trees/c1/cpage-dist-<tree>). A context is
// <scheme>-<width>-<pointer>-<motion>, e.g. light-1440-fine-full or dark-390-coarse-reduce.
// Served through route; no server runs. One browser per run; a new context per tree and
// scene, each closed in a finally; the browser closed in a finally. TREES=base,cure names
// the trees; SCENES=open,mount,move,key,swipe,touch,wheelglide,reopen,fit,vert,rtl names the scenes.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const TREES = (process.env.TREES ?? "base,cure").split(",");
const SCENES = (process.env.SCENES ?? "open,mount,move,key,swipe,touch,wheelglide,reopen,fit,vert,rtl").split(",");
// Ten page seats scroll at 390; at 1440 twelve word tabs (the page holds twelve) scroll.
const seatsOf = (name) => (name.includes("-1440-") ? Number(process.env.SEATS_WIDE ?? 12) : Number(process.env.SEATS ?? 10));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const ALL = ["light-1440-fine-full", "dark-390-coarse-full", "light-390-coarse-reduce", "dark-1440-fine-reduce"];
const contexts = only ? only.split(",") : ALL;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: width === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: true } : {}),
        },
    };
}

async function load(browser, tree, name, query) {
    const o = optionsOf(name);
    const dist = join(TREE, `cpage-dist-${tree}`);
    const ctx = await browser.newContext(o.ctx);
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?scheme=${o.scheme}&n=${seatsOf(name)}&${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    // The page holds the dock open, as the invitation does until a first interaction, so
    // the idle window (6 s) never folds it under a scene.
    await page.evaluate(() => window.__dock.keepOpen());
    await page.evaluate(() => {
        // One frame of the run: its offset and range, the port's centre and each page
        // seat's centre on the scroll axis (painted boxes), which seat is current and
        // which focused, and the run's own state.
        window.__read = () => {
            const d = document.querySelector('[data-testid="dock"]');
            const run = d.querySelector(".dock-run");
            const v = d.classList.contains("vertical");
            const rb = run.getBoundingClientRect();
            const portC = v ? rb.top + rb.height / 2 : rb.left + rb.width / 2;
            const seats = [...run.querySelectorAll("[data-page]")];
            const centre = (s) => {
                const b = s.getBoundingClientRect();
                return +((v ? b.top + b.height / 2 : b.left + b.width / 2) - portC).toFixed(2);
            };
            return {
                t: +performance.now().toFixed(1),
                pos: +(v ? run.scrollTop : run.scrollLeft).toFixed(2),
                max: v ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth,
                port: v ? run.clientHeight : run.clientWidth,
                off: seats.map(centre),
                cur: seats.findIndex((s) => s.getAttribute("aria-current") === "true"),
                focus: seats.findIndex((s) => s === document.activeElement),
                fits: d.hasAttribute("data-run-fits"),
                open: run.classList.contains("is-active"),
                morph: d.hasAttribute("data-morphing"),
                snap: run.style.scrollSnapType || "",
                overflow: getComputedStyle(run).overflowX + "/" + getComputedStyle(run).overflowY,
            };
        };
        window.__rec = (ms) =>
            new Promise((resolve) => {
                const frames = [];
                const t0 = performance.now();
                const step = () => {
                    frames.push(window.__read());
                    if (performance.now() - t0 < ms) requestAnimationFrame(step);
                    else resolve(frames);
                };
                requestAnimationFrame(step);
            });
    });
    return { ctx, page, o };
}

// The frames' travel: the largest step of the offset between two frames, the frames it
// moves over, and the time from its first move to its last.
function travel(frames) {
    let big = 0;
    let moves = 0;
    let first = null;
    let last = null;
    // Only frames where the run shows on both sides: a run folded in one and open in the
    // next took its offset while it was not painted.
    frames = frames.filter((f) => f.open);
    for (let i = 1; i < frames.length; i++) {
        const d = Math.abs(frames[i].pos - frames[i - 1].pos);
        if (d > 0.3) {
            moves++;
            first ??= frames[i - 1].t;
            last = frames[i].t;
        }
        big = Math.max(big, d);
    }
    const heldSnap = frames.filter((f) => f.snap === "none").length;
    const from = frames[0]?.pos;
    const to = frames.at(-1)?.pos;
    const span = Math.abs(to - from);
    // A jump: the travel is done in fewer than three frames, or one frame carries more
    // than half of it.
    const jump = span > 1 && (moves < 3 || big > span / 2);
    return { big: +big.toFixed(2), moves, ms: first == null ? 0 : +(last - first).toFixed(0), heldSnap, from, to, jump };
}

const at = (r, i) => (i >= 0 ? r.off[i] : null);
// Mobile WebKit (a coarse context there) takes no wheel and no synthesized swipe.
const noWheel = (o) => engine === "webkit" && o.coarse;

async function scene(browser, tree, name, sceneName) {
    const N = seatsOf(name);
    const mid = Math.ceil(N / 2);
    const rows = [];
    const settle = async (page, ms = 1500) => {
        await sleep(ms);
        return page.evaluate(() => window.__read());
    };
    const run = async (query, body) => {
        const { ctx, page, o } = await load(browser, tree, name, query);
        try {
            await body(page, o);
            const errors = await page.evaluate(() => window.__errors);
            if (errors.length) rows.push({ cell: "errors", errors });
        } finally {
            await ctx.close();
        }
    };
    if (sceneName === "open") {
        for (const k of [1, mid, N]) {
            await run(`cell=site&mount=closed&cur=${k}`, async (page) => {
                await sleep(400);
                const before = await page.evaluate(() => window.__read());
                const rec = page.evaluate(() => window.__rec(1400));
                await page.evaluate(() => window.__dock.expand());
                const frames = await rec;
                const r = await settle(page, 600);
                rows.push({ cell: `open-${k}`, delta: at(r, r.cur), fits: r.fits, port: r.port, max: r.max, pos: r.pos, before: before.pos, travel: travel(frames), lastMorph: frames.findLastIndex((f) => f.morph), frames: frames.map((f) => [f.t, f.pos, at(f, f.cur), f.morph ? 1 : 0, f.open ? 1 : 0]) });
            });
        }
    }
    if (sceneName === "mount") {
        for (const k of [1, mid, N]) {
            await run(`cell=site&mount=open&cur=${k}`, async (page) => {
                const r = await settle(page, 900);
                rows.push({ cell: `mount-${k}`, delta: at(r, r.cur), fits: r.fits, port: r.port, max: r.max, pos: r.pos });
            });
        }
    }
    if (sceneName === "move") {
        await run(`cell=site&mount=open&cur=1`, async (page) => {
            await sleep(900);
            for (const k of [mid, N, 1, 2]) {
                const rec = page.evaluate(() => window.__rec(1300));
                await page.evaluate((i) => window.__setCur(i), k);
                const frames = await rec;
                const r = await settle(page, 400);
                rows.push({ cell: `move-${k}`, delta: at(r, r.cur), pos: r.pos, snap: r.snap, travel: travel(frames), frames: frames.map((f) => [f.t, f.pos, at(f, f.cur), f.snap === "none" ? 1 : 0]) });
            }
        });
    }
    if (sceneName === "key") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page) => {
            await sleep(900);
            await page.evaluate(() => document.querySelector('[aria-current="true"][data-page]').focus());
            await sleep(600);
            // End lands on the capsule's last seat (the song), so two steps back reach
            // the last page.
            for (const key of ["ArrowRight", "ArrowRight", "End", "ArrowLeft", "ArrowLeft", "Home"]) {
                const rec = page.evaluate(() => window.__rec(1100));
                await page.keyboard.press(key);
                const frames = await rec;
                const r = await settle(page, 300);
                rows.push({ cell: `key-${key}`, focus: r.focus + 1, delta: at(r, r.focus), pos: r.pos, travel: travel(frames) });
            }
        });
    }
    if (sceneName === "swipe") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            if (noWheel(o)) return void rows.push({ cell: "swipe", skipped: "no wheel or swipe in mobile WebKit" });
            await sleep(900);
            for (const dist of [-140, 230, -70]) {
                const before = await page.evaluate(() => window.__read());
                const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
                const x = box.x + box.width / 2;
                const y = box.y + box.height / 2;
                if (engine === "chromium") {
                    const cdp = await page.context().newCDPSession(page);
                    await cdp.send("Input.synthesizeScrollGesture", { x, y, xDistance: dist, yDistance: 0, gestureSourceType: o.coarse ? "touch" : "mouse", speed: 900 });
                    await cdp.detach();
                } else {
                    await page.mouse.move(x, y);
                    await page.mouse.wheel(-dist, 0);
                }
                await page.waitForFunction(() => { const run = document.querySelector('[data-testid="dock"] .dock-run'); const p = run.scrollLeft; return new Promise((res) => setTimeout(() => res(run.scrollLeft === p), 300)); }, null, { timeout: 5000 }).catch(() => {});
                const r = await settle(page, 600);
                let near = 0;
                r.off.forEach((d, i) => {
                    if (Math.abs(d) < Math.abs(r.off[near])) near = i;
                });
                rows.push({ cell: `swipe-${dist}`, moved: +(r.pos - before.pos).toFixed(2), near: near + 1, delta: r.off[near], pos: r.pos, max: r.max });
            }
        });
    }
    if (sceneName === "touch" && engine === "chromium") {
        // A finger down on the run when the current seat moves: no glide while it is down;
        // lifted without moving the run, the seat comes to the centre.
        await run(`cell=site&mount=open&cur=1`, async (page, o) => {
            if (!o.coarse) return;
            await sleep(900);
            const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
            const pt = { x: box.x + box.width * 0.7, y: box.y + box.height / 2, id: 1 };
            const cdp = await page.context().newCDPSession(page);
            try {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [pt] });
                const rec = page.evaluate(() => window.__rec(900));
                await page.evaluate((i) => window.__setCur(i), N);
                const down = travel(await rec);
                const held = await page.evaluate(() => window.__read());
                const rec2 = page.evaluate(() => window.__rec(1300));
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                const up = travel(await rec2);
                const r = await settle(page, 400);
                rows.push({ cell: "touch-defer", downMoves: down.moves, heldDelta: at(held, held.cur), delta: at(r, r.cur), snap: r.snap, travel: up });
            } finally {
                await cdp.detach();
            }
        });
        // A swipe that lands on a glide: the glide stops, the swipe travels, and the run
        // rests on a seat with the snap handed back.
        await run(`cell=site&mount=open&cur=1`, async (page, o) => {
            if (!o.coarse) return;
            await sleep(900);
            const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
            await page.evaluate((i) => window.__setCur(i), N);
            await sleep(120);
            const mid = await page.evaluate(() => window.__read());
            const cdp = await page.context().newCDPSession(page);
            try {
                await cdp.send("Input.synthesizeScrollGesture", { x: box.x + box.width / 2, y: box.y + box.height / 2, xDistance: 90, yDistance: 0, gestureSourceType: "touch", speed: 900 });
            } finally {
                await cdp.detach();
            }
            const r = await settle(page, 1600);
            let near = 0;
            r.off.forEach((d, i) => {
                if (Math.abs(d) < Math.abs(r.off[near])) near = i;
            });
            rows.push({ cell: "swipe-mid-glide", midPos: mid.pos, midSnap: mid.snap, pos: r.pos, snap: r.snap, near: near + 1, delta: r.off[near] });
        });
    }
    if (sceneName === "wheelglide") {
        // A wheel mid-glide stops the glide and hands the snap back; the run rests on a seat.
        await run(`cell=site&mount=open&cur=1`, async (page, o) => {
            if (noWheel(o)) return void rows.push({ cell: "wheel-mid-glide", skipped: "no wheel in mobile WebKit" });
            await sleep(900);
            const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
            await page.evaluate((i) => window.__setCur(i), N);
            await sleep(120);
            const mid = await page.evaluate(() => window.__read());
            await page.mouse.wheel(-60, 0);
            await sleep(1600);
            const r = await page.evaluate(() => window.__read());
            let near = 0;
            r.off.forEach((d, i) => {
                if (Math.abs(d) < Math.abs(r.off[near])) near = i;
            });
            rows.push({ cell: "wheel-mid-glide", midPos: mid.pos, midSnap: mid.snap, pos: r.pos, snap: r.snap, near: near + 1, delta: r.off[near] });
        });
    }
    if (sceneName === "reopen") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            await sleep(900);
            const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
            // The reader scrolls the run: a wheel, or in mobile WebKit a script's scroll.
            if (noWheel(o)) await page.evaluate(() => document.querySelector('[data-testid="dock"] .dock-run').scrollBy({ left: 260 }));
            else {
                await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
                await page.mouse.wheel(260, 0);
            }
            await sleep(1200);
            const scrolled = await page.evaluate(() => window.__read());
            await page.mouse.move(5, 5);
            await page.evaluate(() => {
                window.__dock.release();
                window.__dock.collapse();
            });
            await sleep(1500);
            const folded = await page.evaluate(() => window.__read());
            const rec = page.evaluate(() => window.__rec(1400));
            await page.evaluate(() => {
                window.__dock.expand();
                window.__dock.keepOpen();
            });
            const frames = await rec;
            const r = await settle(page, 500);
            rows.push({ cell: "reopen", scrolledDelta: at(scrolled, scrolled.cur), foldedPos: folded.pos, delta: at(r, r.cur), pos: r.pos, travel: travel(frames) });
        });
    }
    if (sceneName === "fit") {
        // At 390 the open seat alone nearly fills the run, so one page seat fits there.
        const fitn = name.includes("-390-") ? 1 : 3;
        await run(`cell=fit&mount=open&cur=1&fitn=${fitn}`, async (page) => {
            await sleep(1200);
            const r = await page.evaluate(() => window.__read());
            const dock = page.locator('[data-testid="dock"]');
            const box = await dock.boundingBox();
            const pad = 24;
            const { createHash } = await import("node:crypto");
            const shot = async () => page.screenshot({ clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + 2 * pad, height: box.height + 2 * pad }, animations: "disabled" });
            const png = await shot();
            await sleep(400);
            const again = await shot();
            const sha = (b) => createHash("sha256").update(b).digest("hex").slice(0, 16);
            const css = await page.evaluate(() => { const run = document.querySelector('[data-testid="dock"] .dock-run'); const a = getComputedStyle(run, "::after"); return { after: a.inlineSize, room: getComputedStyle(document.querySelector('[data-testid="dock"]')).getPropertyValue("--_dock-run-room"), sw: run.scrollWidth, cw: run.clientWidth }; });
            rows.push({ cell: `fit-${fitn}`, fits: r.fits, overflow: r.overflow, pos: r.pos, max: r.max, css, box: [box.x, box.y, box.width, box.height].map((n) => +n.toFixed(2)), sha: sha(png), stable: sha(png) === sha(again) });
            writeFileSync(out.replace(/\.json$/, `-fit-${tree}-${name}.png`), png);
        });
    }
    if (sceneName === "vert" || sceneName === "rtl") {
        for (const k of [1, mid, N]) {
            await run(`cell=${sceneName}&mount=open&cur=${k}`, async (page) => {
                const r = await settle(page, 900);
                rows.push({ cell: `${sceneName}-mount-${k}`, delta: at(r, r.cur), fits: r.fits, port: r.port, max: r.max, pos: r.pos });
            });
        }
        await run(`cell=${sceneName}&mount=closed&cur=${N}`, async (page, o) => {
            await sleep(400);
            await page.evaluate(() => window.__dock.expand());
            const r = await settle(page, 1500);
            rows.push({ cell: `${sceneName}-open-${N}`, delta: at(r, r.cur), pos: r.pos, max: r.max });
            const rec = page.evaluate(() => window.__rec(1300));
            await page.evaluate((i) => window.__setCur(i), mid);
            const frames = await rec;
            const m = await settle(page, 400);
            rows.push({ cell: `${sceneName}-move-${mid}`, delta: at(m, m.cur), pos: m.pos, travel: travel(frames) });
            await page.evaluate(() => document.querySelector('[aria-current="true"][data-page]').focus());
            await sleep(400);
            await page.keyboard.press(sceneName === "vert" ? "ArrowDown" : "ArrowRight");
            const kr = await settle(page, 1200);
            rows.push({ cell: `${sceneName}-key`, focus: kr.focus, delta: at(kr, kr.focus), pos: kr.pos });
            // A wheel each way along the run: it moves, and rests with a seat centred.
            if (noWheel(o)) return;
            const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
            for (const d of [-120, 120]) {
                const w0 = await page.evaluate(() => window.__read());
                await page.mouse.wheel(sceneName === "vert" ? 0 : d, sceneName === "vert" ? d : 0);
                const w = await settle(page, 1600);
                let near = 0;
                w.off.forEach((x, i) => {
                    if (Math.abs(x) < Math.abs(w.off[near])) near = i;
                });
                rows.push({ cell: `${sceneName}-wheel-${d}`, moved: +(w.pos - w0.pos).toFixed(2), near: near + 1, delta: w.off[near], pos: w.pos });
            }
        });
    }
    return rows;
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), seats: { 390: seatsOf("-390-"), 1440: seatsOf("-1440-") }, cells: {} };
try {
    for (const name of contexts) {
        for (const tree of TREES) {
            for (const s of SCENES) {
                const key = `${tree}|${name}|${s}`;
                try {
                    result.cells[key] = await scene(browser, tree, name, s);
                } catch (e) {
                    result.cells[key] = [{ cell: "error", error: String(e).slice(0, 400) }];
                }
                process.stdout.write(`${key} done\n`);
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result));
