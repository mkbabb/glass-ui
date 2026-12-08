// probe4.mjs <chromium|webkit> <out.json> [context,...]: round 4's cells, the round-3 critic's
// critic3.mjs (tools/critic-r3) on the same page (tools/critic-r3/page), built over each ref in
// the lane tree trees/c1 (c4page-dist-<ref>, tools/r4/build.sh). One change: the `hold` scene
// holds the press for each of HOLD_MS (a comma list, "80,120" by default) in turn, and reads
// when the run first moved after the down. Scenes, as critic3.mjs: move, key, press (a
// mouse.click, down and up in one task), hold, noclock. One browser per run, a context per
// cell, each closed in a finally; the browser closed in a finally. Served through route.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const TREES = (process.env.TREES ?? "base3,row-r3,r4-1").split(",");
const SCENES = (process.env.SCENES ?? "hold,press").split(",");
const HOLDS = (process.env.HOLD_MS ?? "80,120").split(",").map(Number);
const MOUNTS = (process.env.MOUNTS ?? "0,1").split(",").map(Number);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const contexts = (only ?? "light-390-fine-reduce,dark-1440-fine-reduce").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function optionsOf(name) {
    const [scheme, width, pointer, motion] = name.split("-");
    const coarse = pointer === "coarse";
    return {
        scheme,
        coarse,
        reduce: motion === "reduce",
        ctx: {
            viewport: { width: Number(width), height: Number(width) < 1000 ? 844 : 900 },
            colorScheme: scheme,
            reducedMotion: motion === "reduce" ? "reduce" : "no-preference",
            ...(coarse ? { hasTouch: true, isMobile: engine === "chromium" } : {}),
        },
    };
}

const READER = () => {
    const R = () => window.__root ?? document;
    window.__read = () => {
        const d = R().querySelector('[data-testid="dock"]');
        const run = d.querySelector(".dock-run");
        const rb = run.getBoundingClientRect();
        const portC = rb.left + rb.width / 2;
        const seats = [...run.querySelectorAll("[data-page]")];
        const centre = (s) => {
            const b = s.getBoundingClientRect();
            return +(b.left + b.width / 2 - portC).toFixed(2);
        };
        const active = R().activeElement;
        return {
            t: +performance.now().toFixed(1),
            pos: +run.scrollLeft.toFixed(2),
            port: run.clientWidth,
            portLeft: rb.left,
            portRight: rb.right,
            portMidY: rb.top + rb.height / 2,
            rects: seats.map((s) => {
                const b = s.getBoundingClientRect();
                return [b.left, b.right];
            }),
            off: seats.map(centre),
            cur: seats.findIndex((s) => s.getAttribute("aria-current") === "true"),
            focused: seats.findIndex((s) => s === active || s.contains(active)),
            snap: run.style.scrollSnapType || "",
            records: window.__rootRecords ?? null,
        };
    };
    window.__rec = (ms) =>
        new Promise((resolve) => {
            const frames = [];
            const t0 = performance.now();
            const step = (now) => {
                const r = window.__read();
                frames.push({ t: +now.toFixed(1), pos: r.pos });
                if (performance.now() - t0 < ms) requestAnimationFrame(step);
                else resolve(frames);
            };
            requestAnimationFrame(step);
        });
};

async function load(browser, tree, name, query, warns) {
    const o = optionsOf(name);
    const dist = join(TREE, `c4page-dist-${tree}`);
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
    page.on("console", (m) => {
        if (m.type() === "warning" && m.text().includes("[GlassDock]")) warns.push(m.text());
    });
    await page.goto(`http://page.local/page/?scheme=${o.scheme}&observe=1&${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    await page.evaluate(() => window.__dock.keepOpen());
    await page.evaluate(READER);
    return { ctx, page, o };
}

function motion(frames) {
    let big = 0;
    let moving = 0;
    let first = -1;
    let last = -1;
    for (let i = 1; i < frames.length; i++) {
        const d = Math.abs(frames[i].pos - frames[i - 1].pos);
        if (d > 0.5) {
            moving++;
            if (first < 0) first = i;
            last = i;
        }
        big = Math.max(big, d);
    }
    const travel = Math.abs(frames.at(-1).pos - frames[0].pos);
    return {
        travel: +travel.toFixed(2),
        bigStep: +big.toFixed(2),
        bigShare: travel > 0 ? +(big / travel).toFixed(3) : null,
        moving,
        ms: first > 0 ? +(frames[last].t - frames[first - 1].t).toFixed(1) : 0,
    };
}

const N = (name) => (name.includes("-1440-") ? 12 : 10);

async function scene(browser, tree, name, s, rows) {
    const n = N(name);
    const mid = Math.ceil(n / 2);
    const run = async (query, body) => {
        const warns = [];
        const { ctx, page, o } = await load(browser, tree, name, `n=${n}&${query}`, warns);
        try {
            await body(page, o, warns);
            const errors = await page.evaluate(() => window.__errors);
            if (errors.length) rows.push({ tree, cell: `${s}-errors`, errors });
        } finally {
            await ctx.close();
        }
    };
    const read = (page) => page.evaluate(() => window.__read());
    for (const shadow of MOUNTS) {
        if (s === "move") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page, o, warns) => {
                await sleep(1200);
                const r0 = await read(page);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.evaluate((i) => window.__setCur(i), mid);
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                rows.push({ tree, cell: `move-shadow${shadow}`, startDelta: r0.off[r0.cur], endDelta: r.off[r.cur], snap: r.snap, warns: warns.length, records: r.records - r0.records, ...motion(frames) });
            });
        }
        if (s === "key") {
            await run(`cell=site&mount=open&cur=3&shadow=${shadow}`, async (page, o, warns) => {
                await sleep(1200);
                await page.evaluate(() => (window.__root ?? document).querySelector('[data-page="3"]').focus());
                await sleep(400);
                const r0 = await read(page);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.keyboard.press("ArrowRight");
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                rows.push({ tree, cell: `key-shadow${shadow}`, focused: r.focused + 1, endDelta: r.focused >= 0 ? r.off[r.focused] : null, snap: r.snap, warns: warns.length, records: r.records - r0.records, ...motion(frames) });
            });
        }
        if (s === "press") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}`, async (page, o, warns) => {
                await sleep(1200);
                const r0 = await read(page);
                // The first seat after the current one that the port cuts at its far end.
                const i = r0.rects.findIndex(([l, rt], k) => k > r0.cur && rt > r0.portRight + 0.5 && l < r0.portRight - 4);
                if (i < 0) {
                    rows.push({ tree, cell: `press-shadow${shadow}`, na: "no cut seat" });
                    return;
                }
                const x = (Math.max(r0.rects[i][0], r0.portLeft) + r0.portRight) / 2;
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                if (o.coarse) await page.touchscreen.tap(x, r0.portMidY);
                else await page.mouse.click(x, r0.portMidY);
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                rows.push({ tree, cell: `press-shadow${shadow}`, pressed: i + 1, cur: r.cur + 1, cutBy: +(r0.rects[i][1] - r0.portRight).toFixed(1), endDelta: r.off[i], snap: r.snap, warns: warns.length, records: r.records - r0.records, ...motion(frames) });
            });
        }
        if (s === "hold") for (const holdMs of HOLDS) {
            // A mouse press held as a hand holds one (holdMs) on the visible part of the first
            // seat the port cuts at its far end: does the press still select that seat, once
            // the button lifts? The run's offset is read every frame from the down, so the
            // first move is timed against the up.
            await run(`cell=site&mount=open&cur=${process.env.HOLD_CUR ?? 1}&shadow=${shadow}`, async (page, o, warns) => {
                await sleep(1200);
                const r0 = await read(page);
                const i = r0.rects.findIndex(([l, rt], k) => k > r0.cur && rt > r0.portRight + 0.5 && l < r0.portRight - 4);
                if (i < 0) {
                    rows.push({ tree, cell: `hold${holdMs}-shadow${shadow}`, na: "no cut seat" });
                    return;
                }
                const x = (Math.max(r0.rects[i][0], r0.portLeft) + r0.portRight) / 2;
                await page.evaluate(() => {
                    window.__clicks = [];
                    (window.__root ?? document).addEventListener("click", (e) => window.__clicks.push(e.composedPath()[0]?.closest?.("[data-page]")?.getAttribute("data-page") ?? (e.composedPath()[0]?.className || "?")), true);
                    window.__marks = {};
                    window.addEventListener("mousedown", () => (window.__marks.down = performance.now()), true);
                    window.addEventListener("mouseup", () => (window.__marks.up = performance.now()), true);
                });
                await page.mouse.move(x, r0.portMidY);
                const rec = page.evaluate((ms) => window.__rec(ms), holdMs + 1300);
                await sleep(40);
                await page.mouse.down();
                await sleep(holdMs);
                const mid = await read(page);
                await page.mouse.up();
                const frames = await rec;
                await sleep(200);
                const r = await read(page);
                const clicks = await page.evaluate(() => window.__clicks);
                const marks = await page.evaluate(() => window.__marks);
                const under = mid.rects.findIndex(([l, rt]) => l <= x && x <= rt);
                const firstMove = frames.find((f) => Math.abs(f.pos - r0.pos) > 0.5);
                rows.push({
                    tree, cell: `hold${holdMs}-shadow${shadow}`, holdMs, pressed: i + 1, cutBy: +(r0.rects[i][1] - r0.portRight).toFixed(1),
                    movedByUp: +(mid.pos - r0.pos).toFixed(1), underAtUp: under + 1, clicks, cur: r.cur + 1, selected: r.cur === i,
                    endDelta: r.off[r.cur], pressedDelta: r.off[i],
                    firstMoveAfterUp: firstMove && marks.up ? +(firstMove.t - marks.up).toFixed(1) : null,
                    heldMs: marks.up && marks.down ? +(marks.up - marks.down).toFixed(1) : null,
                    warns: warns.length, ...motion(frames),
                });
            });
        }
        if (s === "noclock") {
            await run(`cell=site&mount=open&cur=1&shadow=${shadow}&noclock=1`, async (page, o, warns) => {
                await sleep(1200);
                const rec = page.evaluate(() => window.__rec(900));
                await sleep(60);
                await page.evaluate((i) => window.__setCur(i), mid);
                const frames = await rec;
                await sleep(400);
                const r = await read(page);
                await page.evaluate((i) => window.__setCur(i), n);
                await sleep(900);
                const r2 = await read(page);
                rows.push({ tree, cell: `noclock-shadow${shadow}`, endDelta: r.off[r.cur], endDelta2: r2.off[r2.cur], warns: warns.length, ...motion(frames) });
            });
        }
    }
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, version: browser.version(), cells: {} };
try {
    for (const name of contexts) {
        for (const s of SCENES) {
            const rows = [];
            for (const tree of TREES) {
                try {
                    await scene(browser, tree, name, s, rows);
                } catch (e) {
                    rows.push({ tree, cell: "error", error: String(e).slice(0, 400) });
                }
            }
            result.cells[`${name}|${s}`] = rows;
            process.stdout.write(`${name}|${s} done\n`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
