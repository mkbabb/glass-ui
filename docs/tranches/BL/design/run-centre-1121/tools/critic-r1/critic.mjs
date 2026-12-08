// critic.mjs <chromium|webkit> <out.json> [context,...]: the critic's round-1 witness, on the
// lane's own page (tools/page) built over the critic tree's base and cure
// (trees/k1/kpage-dist-<ref>). Served through route; no server. One browser per run, a new
// context per tree and scene, each closed in a finally; the browser closed in a finally.
// SCENES=caps,peek,exchange,nocur,resize,foldglide,churn,stucktouch,vcaps
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k1";
const TREES = (process.env.TREES ?? "base-br,cure").split(",");
const SCENES = (process.env.SCENES ?? "caps,peek,exchange,nocur,resize,foldglide,churn,stucktouch,vcaps").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const ALL = ["light-390-coarse-full", "dark-1440-fine-full", "dark-390-coarse-reduce", "light-1440-fine-reduce"];
const contexts = only ? only.split(",") : ALL;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const seatsOf = (name) => (name.includes("-1440-") ? 12 : 10);

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: Number(width) < 1000 ? { width: Number(width), height: 844 } : { width: Number(width), height: 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

async function load(browser, tree, name, query) {
    const o = optionsOf(name);
    const dist = join(TREE, `kpage-dist-${tree}`);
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
    await page.goto(`http://page.local/page/?scheme=${o.scheme}&${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.evaluate(() => window.__dock.keepOpen());
    await page.evaluate(() => {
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
            const len = (s) => +(v ? s.getBoundingClientRect().height : s.getBoundingClientRect().width).toFixed(2);
            // Each seat's length showing inside the run's padding box (its clip).
            const shows = (s) => {
                const b = s.getBoundingClientRect();
                const lo = Math.max(v ? b.top : b.left, v ? rb.top : rb.left);
                const hi = Math.min(v ? b.bottom : b.right, v ? rb.bottom : rb.right);
                return +Math.max(0, hi - lo).toFixed(2);
            };
            // The cut caps' and the run clip's progress (0 rest, 1 cut), by animation name.
            const caps = {};
            for (const a of document.getAnimations()) {
                const n = a.animationName;
                if (!n || !/^gl-dock-(cap|clip)-/.test(n)) continue;
                const p = a.effect?.getComputedTiming().progress;
                caps[n.replace("gl-dock-", "")] = p == null ? null : +p.toFixed(3);
            }
            const px = (expr) => {
                const el = document.createElement("div");
                el.style.cssText = `position:absolute;visibility:hidden;inline-size:${expr}`;
                d.appendChild(el);
                const w = el.getBoundingClientRect().width;
                el.remove();
                return +w.toFixed(2);
            };
            return {
                t: +performance.now().toFixed(1),
                pos: +(v ? run.scrollTop : run.scrollLeft).toFixed(2),
                max: v ? run.scrollHeight - run.clientHeight : run.scrollWidth - run.clientWidth,
                port: v ? run.clientHeight : run.clientWidth,
                off: seats.map(centre),
                len: seats.map(len),
                shows: seats.map(shows),
                cur: seats.findIndex((s) => s.getAttribute("aria-current") === "true"),
                fits: d.hasAttribute("data-run-fits"),
                open: run.classList.contains("is-active"),
                snap: run.style.scrollSnapType || "",
                room: getComputedStyle(d).getPropertyValue("--_dock-run-room"),
                pitch: px("var(--dock-pitch)"),
                caps,
            };
        };
        window.__rec = (ms, fn) =>
            new Promise((resolve) => {
                const frames = [];
                const t0 = performance.now();
                const step = () => {
                    const r = window.__read();
                    frames.push({ t: r.t, pos: r.pos, off: r.off, len: r.len, snap: r.snap, open: r.open });
                    if (performance.now() - t0 < ms) requestAnimationFrame(step);
                    else resolve(frames);
                };
                requestAnimationFrame(step);
            });
    });
    return { ctx, page, o };
}

const near = (r) => {
    let n = 0;
    r.off.forEach((d, i) => {
        if (Math.abs(d) < Math.abs(r.off[n])) n = i;
    });
    return n;
};

async function scene(browser, tree, name, s) {
    const N = seatsOf(name);
    const mid = Math.ceil(N / 2);
    const rows = [];
    const run = async (query, body) => {
        const { ctx, page, o } = await load(browser, tree, name, `n=${N}&${query}`);
        try {
            await body(page, o);
            const errors = await page.evaluate(() => window.__errors);
            if (errors.length) rows.push({ cell: "errors", errors });
        } finally {
            await ctx.close();
        }
    };
    const read = (page) => page.evaluate(() => window.__read());
    if (s === "caps" || s === "vcaps") {
        const cell = s === "vcaps" ? "vert" : "site";
        for (const k of [1, mid, N]) {
            await run(`cell=${cell}&mount=open&cur=${k}`, async (page) => {
                await sleep(1200);
                const r = await read(page);
                rows.push({ cell: `${s}-cur${k}`, delta: r.off[r.cur], pos: r.pos, max: r.max, pitch: r.pitch, room: r.room, fromStart: r.pos, fromEnd: +(r.max - r.pos).toFixed(2), caps: r.caps, curLen: r.len[r.cur], minLen: Math.min(...r.len) });
            });
        }
    }
    if (s === "narrow") {
        // A phone under 390: the open seat against the port, its peek, and where swipes rest.
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            await sleep(1200);
            const r = await read(page);
            const c = r.cur;
            const res = [];
            if (engine === "chromium") {
                for (const dist of [-40, 60, -25]) {
                    const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
                    const cdp = await page.context().newCDPSession(page);
                    try {
                        await cdp.send("Input.synthesizeScrollGesture", { x: box.x + box.width / 2, y: box.y + box.height / 2, xDistance: dist, yDistance: 0, gestureSourceType: "touch", speed: 600 });
                    } finally {
                        await cdp.detach();
                    }
                    await sleep(1200);
                    const w = await read(page);
                    const n = near(w);
                    res.push({ dist, pos: w.pos, near: n + 1, delta: w.off[n], snap: w.snap });
                }
            }
            rows.push({ cell: "narrow", port: r.port, curLen: r.len[c], curShows: r.shows[c], before: r.shows[c - 1], after: r.shows[c + 1], delta: r.off[c], swipes: res });
        });
    }
    if (s === "nocur3") {
        for (let i = 0; i < 3; i++) {
            await run(`cell=site&mount=open&cur=0`, async (page) => {
                await sleep(1200);
                const r = await read(page);
                rows.push({ cell: `nocur-${i}`, pos: r.pos, firstDelta: r.off[0], room: r.room });
            });
        }
        await run(`cell=site&mount=closed&cur=0`, async (page) => {
            await sleep(400);
            await page.evaluate(() => window.__dock.expand());
            await sleep(1500);
            const r = await read(page);
            rows.push({ cell: "nocur-open", pos: r.pos, firstDelta: r.off[0], room: r.room });
        });
    }
    if (s === "fitresize") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page) => {
            await sleep(1200);
            const out = [];
            for (const width of [1300, 390, 1300, 390]) {
                await page.evaluate(() => (window.__errors.length = 0));
                await page.setViewportSize({ width, height: 844 });
                await sleep(1500);
                const r = await read(page);
                const errors = await page.evaluate(() => window.__errors.slice());
                out.push({ width, fits: r.fits, delta: r.off[r.cur], errors });
            }
            rows.push({ cell: "fitresize", out });
        });
    }
    if (s === "tapglide" && engine === "chromium") {
        // A finger lands on the run while it glides to a new current seat, and lifts without
        // moving it (a thumb that rests on the dock): where does the run rest?
        for (const hold of [80, 250]) {
            await run(`cell=site&mount=open&cur=1`, async (page, o) => {
                if (!o.coarse) return;
                await sleep(1200);
                const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
                const pt = { x: box.x + box.width * 0.5, y: box.y + box.height / 2, id: 1 };
                await page.evaluate((i) => window.__setCur(i), N);
                await sleep(100);
                const cdp = await page.context().newCDPSession(page);
                let mid;
                try {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [pt] });
                    mid = await read(page);
                    await sleep(hold);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                } finally {
                    await cdp.detach();
                }
                await sleep(1500);
                const r = await read(page);
                const n = near(r);
                rows.push({ cell: `tapglide-${hold}`, midPos: mid.pos, pos: r.pos, curDelta: r.off[r.cur], near: n + 1, nearDelta: r.off[n], snap: r.snap });
            });
        }
    }
    if (s === "grow") {
        // A run that fits gains seats while open (a route list grows) and starts to scroll.
        const fitn = name.includes("-1440-") ? 3 : 1;
        await run(`cell=fit&mount=open&cur=1&fitn=${fitn}`, async (page) => {
            await sleep(1200);
            const r0 = await read(page);
            const rec = page.evaluate(() => window.__rec(1200));
            await sleep(60);
            await page.evaluate((add) => {
                const run = document.querySelector('[data-testid="dock"] .dock-run');
                const last = [...run.querySelectorAll("[data-page]")].at(-1);
                for (let i = 0; i < add; i++) {
                    const c = last.cloneNode(true);
                    c.removeAttribute("aria-current");
                    c.setAttribute("data-page", String(100 + i));
                    run.appendChild(c);
                }
            }, 9);
            const frames = await rec;
            await sleep(600);
            const r = await read(page);
            let big = 0;
            for (let i = 1; i < frames.length; i++) big = Math.max(big, Math.abs(frames[i].off[0] - frames[i - 1].off[0]));
            rows.push({ cell: "grow", fitsBefore: r0.fits, fitsAfter: r.fits, room: r.room, curDeltaBefore: r0.off[0], curDelta: r.off[0], pos: r.pos, max: r.max, firstSeatBigStep: +big.toFixed(2) });
        });
    }
    if (s === "peek") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page) => {
            await sleep(1200);
            const r = await read(page);
            const c = r.cur;
            rows.push({ cell: "peek", port: r.port, curLen: r.len[c], before: r.shows[c - 1], after: r.shows[c + 1], delta: r.off[c], pos: r.pos });
        });
    }
    if (s === "exchange") {
        // Follow seat `to` (a fixed index) across the change, from the frame before it.
        const from = 3;
        const to = mid + 1;
        await run(`cell=site&mount=open&cur=${from}`, async (page) => {
            await sleep(1200);
            const rec = page.evaluate(() => window.__rec(1400));
            await sleep(60);
            await page.evaluate((i) => window.__setCur(i), to);
            const frames = await rec;
            let big = 0;
            let bigAt = -1;
            let lenStep = 0;
            for (let i = 1; i < frames.length; i++) {
                const d = Math.abs(frames[i].off[to - 1] - frames[i - 1].off[to - 1]);
                if (d > big) {
                    big = d;
                    bigAt = i;
                }
                lenStep = Math.max(lenStep, Math.abs(frames[i].len[from - 1] - frames[i - 1].len[from - 1]));
            }
            const span = Math.abs(frames.at(-1).off[to - 1] - frames[0].off[to - 1]);
            rows.push({ cell: `exchange-${from}-${to}`, span: +span.toFixed(2), bigStep: +big.toFixed(2), bigAt, leavingLenStep: +lenStep.toFixed(2), endDelta: frames.at(-1).off[to - 1], frames: frames.slice(0, 8).map((f) => [f.t, f.pos, f.off[to - 1], f.len[from - 1], f.len[to - 1]]) });
        });
    }
    if (s === "nocur") {
        await run(`cell=site&mount=open&cur=0`, async (page) => {
            await sleep(1200);
            const r = await read(page);
            const showing = r.shows.filter((x) => x > 0).length;
            const emptyLead = +(r.off[0] + r.port / 2 - r.len[0] / 2).toFixed(2);
            rows.push({ cell: "nocur", pos: r.pos, max: r.max, firstDelta: r.off[0], showing, emptyLead, port: r.port, caps: r.caps });
        });
    }
    if (s === "resize") {
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            await sleep(1200);
            const r0 = await read(page);
            const w = name.includes("-390-") ? [430, 360] : [1300, 1500];
            const out = [];
            for (const width of w) {
                await page.setViewportSize({ width, height: name.includes("-390-") ? 844 : 900 });
                await sleep(1500);
                const r = await read(page);
                out.push({ width, delta: r.off[r.cur], fits: r.fits, room: r.room, pos: r.pos, max: r.max });
            }
            rows.push({ cell: "resize", before: r0.off[r0.cur], after: out });
        });
    }
    if (s === "foldglide") {
        await run(`cell=site&mount=open&cur=1`, async (page) => {
            await sleep(1200);
            await page.evaluate((i) => window.__setCur(i), N);
            await sleep(120);
            await page.mouse.move(5, 5);
            await page.evaluate(() => {
                window.__dock.release();
                window.__dock.collapse();
            });
            await sleep(1500);
            const folded = await read(page);
            await page.evaluate(() => {
                window.__dock.expand();
                window.__dock.keepOpen();
            });
            await sleep(1500);
            const r = await read(page);
            rows.push({ cell: "foldglide", foldedSnap: folded.snap, snap: r.snap, delta: r.off[r.cur], pos: r.pos });
        });
    }
    if (s === "churn" && engine === "chromium") {
        // A seat's subtree changes every frame (a badge, a count) while a finger swipes.
        await run(`cell=site&mount=open&cur=${mid}`, async (page, o) => {
            if (!o.coarse) return;
            await sleep(1200);
            await page.evaluate(() => {
                const seat = document.querySelector('[data-page="2"]');
                let on = false;
                const tick = () => {
                    on = !on;
                    if (on) {
                        const b = document.createElement("i");
                        b.className = "w-badge";
                        seat.appendChild(b);
                    } else seat.querySelector(".w-badge")?.remove();
                    window.__churn = requestAnimationFrame(tick);
                };
                window.__churn = requestAnimationFrame(tick);
            });
            const res = [];
            for (const dist of [-140, 230, -70]) {
                const box = await page.locator('[data-testid="dock"] .dock-run').boundingBox();
                const before = await read(page);
                const rec = page.evaluate(() => window.__rec(1800));
                const cdp = await page.context().newCDPSession(page);
                try {
                    await cdp.send("Input.synthesizeScrollGesture", { x: box.x + box.width / 2, y: box.y + box.height / 2, xDistance: dist, yDistance: 0, gestureSourceType: "touch", speed: 900 });
                } finally {
                    await cdp.detach();
                }
                const frames = await rec;
                await sleep(500);
                const r = await read(page);
                let big = 0;
                for (let i = 1; i < frames.length; i++) big = Math.max(big, Math.abs(frames[i].pos - frames[i - 1].pos));
                const n = near(r);
                res.push({ dist, moved: +(r.pos - before.pos).toFixed(2), near: n + 1, delta: r.off[n], snap: r.snap, bigStep: +big.toFixed(2) });
            }
            await page.evaluate(() => cancelAnimationFrame(window.__churn));
            rows.push({ cell: "churn-swipes", res });
        });
    }
    if (s === "stucktouch" && engine === "chromium") {
        // A finger lands on a seat that leaves the DOM before the finger lifts; later the
        // current seat moves with no finger on the run.
        await run(`cell=site&mount=open&cur=1`, async (page, o) => {
            if (!o.coarse) return;
            await sleep(1200);
            const seat = await page.locator('[data-page="2"]').boundingBox();
            const cdp = await page.context().newCDPSession(page);
            try {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: seat.x + seat.width / 2, y: seat.y + seat.height / 2, id: 1 }] });
                await page.evaluate(() => {
                    const el = document.querySelector('[data-page="2"]');
                    el.replaceWith(el.cloneNode(true));
                });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } finally {
                await cdp.detach();
            }
            await sleep(300);
            await page.evaluate((i) => window.__setCur(i), N);
            await sleep(1500);
            const r = await read(page);
            rows.push({ cell: "stucktouch", delta: r.off[r.cur], pos: r.pos, snap: r.snap });
        });
    }
    return rows;
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), cells: {} };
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
writeFileSync(out, JSON.stringify(result, null, 1));
