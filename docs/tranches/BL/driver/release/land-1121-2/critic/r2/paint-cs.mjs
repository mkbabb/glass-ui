// [critic round 2] paint-cs.mjs <chromium|webkit> <out.json>: the landing's paint read
// (tools/r2/paint.mjs) on the critic's page over the head's src (trees/critic2/cpage-dist),
// the dock only, card and rounded, light and dark, at VW (1440 default, or 390). Variants:
// `head` as built, and `cs`, the head with one rule added in the page: mid-morph a
// horizontal card or rounded capsule dock's root corner is counter-scaled on the morph
// axis by the box scale, as run.css does for the pill, so its cast keeps the plates'
// corner on every frame. Reads also the root's computed corner and scale at the first
// frame. Pixels over 12/255 against the folded rest, split into the leading and trailing
// 48 columns of the clip (the dock's box plus 24 px).
// [round 2 copy] VW=390 reads at 390 x 844 (default 1440 x 900); shots in readings/r2/shots, named with the width.
// paint.mjs <chromium|webkit> <out.json>: the capsule dock's corners at the morph's ends,
// after the re-cut of the dock's corner rows over the capsule. The capsule critic's round-1
// `paint` read (capsule-fission/critic/r1/probe.mjs), on this landing's page: per tree,
// scheme and shape, the folded rest against the expand's first frame (T 0, the spring held
// before its first step) and the fold's last (T 0, the scalar written to the fold's end),
// for the dock and its twin with no capsule. Added: the dock's first and last frames
// against the twin's (dockVsTwin), with the columns that differ by more than 12/255.
// Pages: trees/stack/ref-<tree>/lpage-dist (TREES, default fission,head); shots in
// readings/recut/shots. Served through route; one browser per run, a new context per cell,
// each closed in a finally, the browser closed in a finally.
import { chromium, firefox, webkit } from "playwright";
import { PNG } from "pngjs";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const DIST = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic2/cpage-dist";
const CS = `.glass-dock[data-capsule][data-morphing]:not(.vertical):not(.shape-pill) { border-radius: calc(var(--_dock-capsule-lead) / max(var(--dock-size-scale, 1), 0.06)) / var(--_dock-capsule-lead); }`;
const SHOTS = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/critic/r2/shots";
const TREES = (process.env.TREES ?? "head,cs").split(",");
const SHAPES = (process.env.SHAPES ?? "card,rounded").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const GATE = () => {
    const raf = window.requestAnimationFrame.bind(window);
    window.__gate = false;
    window.__q = [];
    window.requestAnimationFrame = (cb) => {
        if (window.__gate) {
            window.__q.push(cb);
            return 0;
        }
        return raf(cb);
    };
    window.__open = () => {
        window.__gate = false;
        const q = window.__q;
        window.__q = [];
        raf((t) => q.forEach((cb) => cb(t)));
    };
};

async function open(browser, tree, query, scheme) {
    const dist = DIST;
    const ctx = await browser.newContext({ viewport: process.env.VW === "390" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: "no-preference" });
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.addInitScript(GATE);
    await page.goto(`http://page.local/page/?${query}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    if (tree === "cs") await page.addStyleTag({ content: CS });
    return { ctx, page };
}

function diff(a, b) {
    const pa = PNG.sync.read(a), pb = PNG.sync.read(b);
    const w = Math.min(pa.width, pb.width), h = Math.min(pa.height, pb.height);
    let n = 0, max = 0, x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
    const cols = new Array(w).fill(0);
    for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
            const i = (y * pa.width + x) * 4, j = (y * pb.width + x) * 4;
            const d = Math.max(Math.abs(pa.data[i] - pb.data[j]), Math.abs(pa.data[i + 1] - pb.data[j + 1]), Math.abs(pa.data[i + 2] - pb.data[j + 2]));
            if (d > max) max = d;
            if (d > 12) {
                n++;
                cols[x]++;
                x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
            }
        }
    const profile = cols.map((c, x) => (c ? `${x}:${c}` : "")).filter(Boolean).join(" ");
    const lead = cols.slice(0, 48).reduce((a, b) => a + b, 0), trail = cols.slice(w - 48).reduce((a, b) => a + b, 0);
    return { over12: n, lead, trail, max, bbox: n ? [x0, y0, x1, y1] : null, w: [pa.width, pb.width], h: [pa.height, pb.height], profile };
}

async function frames(browser, tree, scheme, shape, who) {
    const { ctx, page } = await open(browser, tree, `cell=site&shape=${shape}&scheme=${scheme}`, scheme);
    try {
        await sleep(900);
        const api = who === "dock" ? "__dock" : "__twin";
        const clip = await page.evaluate((who) => {
            const b = document.querySelector(`[data-testid="${who}"]`).getBoundingClientRect();
            return { x: Math.floor(b.left - 24), y: Math.floor(b.top - 24), width: Math.ceil(b.width + 48), height: Math.ceil(b.height + 48) };
        }, who);
        const rest = await page.screenshot({ clip, animations: "disabled" });
        const st_rest = await page.evaluate((who) => { const d = document.querySelector(`[data-testid="${who}"]`); return { rootR: getComputedStyle(d).borderTopLeftRadius }; }, who);
        await page.evaluate((api) => {
            window.__gate = true;
            window[api].expand();
        }, api);
        await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
        const st0 = await page.evaluate((who) => {
            const d = document.querySelector(`[data-testid="${who}"]`);
            const cs = getComputedStyle(d);
            return { morphing: d.hasAttribute("data-morphing"), mt: d.style.getPropertyValue("--dock-morph-t"), rootR: cs.borderTopLeftRadius, scale: cs.scale, plateR: getComputedStyle(d.querySelector(":scope > .dock-plate")).borderTopLeftRadius };
        }, who);
        const first = await page.screenshot({ clip, animations: "disabled" });
        await page.evaluate(() => window.__open());
        await sleep(1500);
        await page.evaluate((api) => {
            window.__gate = true;
            window[api].collapse();
        }, api);
        await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
        await page.evaluate((who) => document.querySelector(`[data-testid="${who}"]`).style.setProperty("--dock-morph-t", "1"), who);
        const last = await page.screenshot({ clip, animations: "disabled" });
        const stL = await page.evaluate((who) => {
            const d = document.querySelector(`[data-testid="${who}"]`);
            return { morphing: d.hasAttribute("data-morphing"), collapsed: d.classList.contains("collapsed") };
        }, who);
        await page.evaluate(() => window.__open());
        await sleep(1500);
        const rest2 = await page.screenshot({ clip, animations: "disabled" });
        const errors = await page.evaluate(() => window.__errors ?? []);
        for (const [n, buf] of [["rest", rest], ["first", first], ["last", last]]) writeFileSync(join(SHOTS, `${engine}-${process.env.VW ?? "1440"}-${tree}-${scheme}-${shape}-${who}-${n}.png`), buf);
        return { st_rest, st0, stL, errors, shots: { rest, first, last, rest2 } };
    } finally {
        await ctx.close();
    }
}

const browser = await (engine === "webkit" ? webkit : engine === "firefox" ? firefox : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), trees: TREES, paint: [] };
try {
    for (const tree of TREES)
        for (const scheme of ["light", "dark"])
            for (const shape of SHAPES) {
                try {
                    const d = await frames(browser, tree, scheme, shape, "dock");
                    const row = { tree, scheme, shape, st_rest: d.st_rest, st0: d.st0, errors: d.errors.length,
                        expandFirst: diff(d.shots.rest, d.shots.first), foldLast: diff(d.shots.rest, d.shots.last), restAgain: diff(d.shots.rest, d.shots.rest2) };
                    res.paint.push(row);
                    const f = row.expandFirst, l = row.foldLast;
                    console.log(`${engine} ${process.env.VW ?? "1440"} ${tree} ${scheme} ${shape}: rest root ${d.st_rest.rootR} | first: root ${d.st0.rootR} scale ${d.st0.scale} plate ${d.st0.plateR} | first ${f.over12} (lead ${f.lead}, trail ${f.trail}) last ${l.over12} (lead ${l.lead}, trail ${l.trail}) restAgain ${row.restAgain.over12}`);
                } catch (e) {
                    res.paint.push({ tree, scheme, shape, error: String(e).split("\n")[0] });
                    console.log(`${engine} ${tree} ${scheme} ${shape}: ERROR ${String(e).split("\n")[0]}`);
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(res, null, 1));
}
