// probe-crit8.mjs <engine> <out.json> <name>=<url> ...
// The ninth critic's probe, on Crit8.vue (/crit8.html). Each case on a fresh page; for each
// cell size and build it reads the region's computed row, the wrapper's and the body's height,
// how far the body runs below the wrapper (cut) and how far the wrapper runs below the body
// (gap, room the row keeps that no row fills):
//   - widen: h-widen, laid out at 200 px, widened to 360 in one step, then narrowed to 200;
//   - nested: h-nested, narrowed from 360 to 200 in one step, the outer and inner layer;
//   - open-narrow: h-open-narrow opened by its trigger, the column narrowed 80 ms in;
//   - reverse: h-reverse opened by its trigger and closed again 90 ms in, then opened fully,
//     closed and opened again 90 ms into the close; the wrapper's height in every frame;
//   - rail: h-rail, keyframes' rail shape, its 300 px pane narrowed to 200 in one step;
//   - bounded: h-bounded, keyframes' bounded shape, its 300 px pane narrowed to 200.
//   - then, on the first build only, crit8x.html: glass-free one-row grids narrowed 360 -> 200.
// No gesture. One browser per run, a context per cell and build, each closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const [engineName, out, ...specs] = process.argv.slice(2);
const builds = specs.map((s) => { const i = s.indexOf("="); return { name: s.slice(0, i), url: s.slice(i + 1) }; });
const engine = engineName === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = [
    { name: "390", viewport: { width: 390, height: 844 } },
    { name: "1440", viewport: { width: 1440, height: 900 } },
];
const rec = { engine: engineName, rows: [] };
const row = (r) => { rec.rows.push(r); console.log(JSON.stringify(r)); };
const frames = (page, n = 2) => page.evaluate((n) => new Promise((r) => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

// Reads one layer: `which` 0 is the box's first region, 1 the region inside it.
const read = (page, id, which = 0) => page.evaluate(([id, which]) => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const box = document.querySelector(`[data-testid="${id}"]`);
    let region = box.querySelector(".configurator-layer-region");
    if (which === 1) region = region.querySelector(".configurator-layer-region");
    const wrap = region.firstElementChild;
    const body = wrap.firstElementChild;
    const rr = region.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), br = body.getBoundingClientRect();
    return {
        col: r1(box.getBoundingClientRect().width),
        row: getComputedStyle(region).gridTemplateRows,
        region: r1(rr.height), wrap: r1(wr.height), body: r1(br.height),
        cut: r1(Math.max(0, br.bottom - wr.bottom)), gap: r1(Math.max(0, wr.bottom - br.bottom)),
    };
}, [id, which]);

const setWidth = (page, id, w) => page.evaluate(([id, w]) => {
    const box = document.querySelector(`[data-testid="${id}"]`);
    box.style.transition = "none";
    box.style.inlineSize = `${w}px`;
}, [id, w]);

async function fresh(ctx, url) {
    const page = await ctx.newPage();
    await page.goto(`${url}/crit8.html`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await sleep(600);
    return page;
}

// Samples the wrapper's height in every frame while `plan` clicks the trigger at the given
// times (ms after the first click).
const sample = (page, id, plan, until) => page.evaluate(([id, plan, until]) => new Promise((res) => {
    const box = document.querySelector(`[data-testid="${id}"]`);
    const trig = box.querySelector('[data-slot="configurator-layer-trigger"]');
    const wrap = box.querySelector(".configurator-layer-region").firstElementChild;
    const hs = [];
    const t0 = performance.now();
    let k = 0;
    trig.click(); k++;
    const f = () => {
        const t = performance.now() - t0;
        hs.push([Math.round(t), Math.round(wrap.getBoundingClientRect().height * 10) / 10]);
        if (k < plan.length && t >= plan[k]) { trig.click(); k++; }
        if (t < until) requestAnimationFrame(f); else res(hs);
    };
    requestAnimationFrame(f);
}), [id, plan, until]);

const summarise = (hs) => {
    let maxStep = 0, moving = 0, peak = 0, turns = 0, dir = 0;
    for (let i = 1; i < hs.length; i++) {
        const d = hs[i][1] - hs[i - 1][1];
        if (Math.abs(d) > 0.05) moving++;
        maxStep = Math.max(maxStep, Math.abs(d));
        const s = Math.sign(Math.round(d * 10));
        if (s && dir && s !== dir) turns++;
        if (s) dir = s;
        peak = Math.max(peak, hs[i][1]);
    }
    return { frames: hs.length, moving, maxStep: Math.round(maxStep * 10) / 10, peak, last: hs.at(-1)[1], turns };
};

const browser = await engine.launch();
try {
    for (const b of builds) {
        for (const cell of CELLS) {
            const ctx = await browser.newContext({ viewport: cell.viewport });
            try {
                const base = { build: b.name, cell: cell.name };
                // widen
                {
                    const page = await fresh(ctx, b.url);
                    row({ ...base, case: "widen: at 200 from load", ...(await read(page, "h-widen")) });
                    await setWidth(page, "h-widen", 360);
                    await frames(page);
                    row({ ...base, case: "widen: at 360, two frames after", ...(await read(page, "h-widen")) });
                    await sleep(1000);
                    row({ ...base, case: "widen: at 360, 1 s after", ...(await read(page, "h-widen")) });
                    await setWidth(page, "h-widen", 200);
                    await frames(page);
                    row({ ...base, case: "widen: back at 200, two frames after", ...(await read(page, "h-widen")) });
                    await sleep(1000);
                    row({ ...base, case: "widen: back at 200, 1 s after", ...(await read(page, "h-widen")) });
                    await page.close();
                }
                // nested
                {
                    const page = await fresh(ctx, b.url);
                    row({ ...base, case: "nested: outer at 360", ...(await read(page, "h-nested", 0)) });
                    row({ ...base, case: "nested: inner at 360", ...(await read(page, "h-nested", 1)) });
                    await setWidth(page, "h-nested", 200);
                    await frames(page);
                    row({ ...base, case: "nested: outer at 200, two frames after", ...(await read(page, "h-nested", 0)) });
                    row({ ...base, case: "nested: inner at 200, two frames after", ...(await read(page, "h-nested", 1)) });
                    await sleep(1000);
                    row({ ...base, case: "nested: outer at 200, 1 s after", ...(await read(page, "h-nested", 0)) });
                    row({ ...base, case: "nested: inner at 200, 1 s after", ...(await read(page, "h-nested", 1)) });
                    await page.close();
                }
                // open-narrow
                {
                    const page = await fresh(ctx, b.url);
                    row({ ...base, case: "open-narrow: closed at 360", ...(await read(page, "h-open-narrow")) });
                    await page.evaluate(() => {
                        const box = document.querySelector('[data-testid="h-open-narrow"]');
                        box.querySelector('[data-slot="configurator-layer-trigger"]').click();
                        setTimeout(() => { box.style.transition = "none"; box.style.inlineSize = "200px"; }, 80);
                    });
                    await sleep(450);
                    row({ ...base, case: "open-narrow: 450 ms after the press", ...(await read(page, "h-open-narrow")) });
                    await sleep(1000);
                    row({ ...base, case: "open-narrow: 1.45 s after the press", ...(await read(page, "h-open-narrow")) });
                    await page.close();
                }
                // reverse
                {
                    const page = await fresh(ctx, b.url);
                    const dur = await page.evaluate(() => getComputedStyle(document.querySelector('[data-testid="h-reverse"] .configurator-layer-region')).transitionDuration);
                    const a = await sample(page, "h-reverse", [0, 90], 700);
                    row({ ...base, case: "reverse: open, then close 90 ms in", transition: dur, ...summarise(a), hs: a });
                    await page.evaluate(() => document.querySelector('[data-testid="h-reverse"] [data-slot="configurator-layer-trigger"]').click());
                    await sleep(700);
                    const c = await sample(page, "h-reverse", [0, 90], 700);
                    row({ ...base, case: "reverse: open; close, then open 90 ms in", transition: dur, ...summarise(c), hs: c });
                    await page.close();
                }
                // rail and bounded
                for (const id of ["h-rail", "h-bounded"]) {
                    const page = await fresh(ctx, b.url);
                    const extra = () => page.evaluate((id) => {
                        const r1 = (v) => Math.round(v * 10) / 10;
                        const box = document.querySelector(`[data-testid="${id}"]`);
                        const p = box.querySelector("[data-probe]");
                        return { port: `${box.scrollHeight}/${box.clientHeight}`, probe: r1(p.getBoundingClientRect().height), probeScroll: `${p.scrollHeight}/${p.clientHeight}` };
                    }, id);
                    row({ ...base, case: `${id.slice(2)}: at 300`, ...(await read(page, id)), ...(await extra()) });
                    await setWidth(page, id, 200);
                    await frames(page);
                    row({ ...base, case: `${id.slice(2)}: at 200, two frames after`, ...(await read(page, id)), ...(await extra()) });
                    await sleep(1000);
                    row({ ...base, case: `${id.slice(2)}: at 200, 1 s after`, ...(await read(page, id)), ...(await extra()) });
                    await page.close();
                }
            } finally {
                await ctx.close();
            }
        }
    }
    // The static page (crit8x.html, no glass): one-row grids, each item's height and how far
    // its content runs past it, at 360 px, two frames and 1 s after a one-step narrowing to
    // 200 px, and two frames after a widening back to 360. Read on the first build only.
    for (const cell of CELLS) {
        const ctx = await browser.newContext({ viewport: cell.viewport });
        try {
            const page = await ctx.newPage();
            await page.goto(`${builds[0].url}/crit8x.html`, { waitUntil: "networkidle" });
            await sleep(400);
            const readX = () => page.evaluate(() => [...document.querySelectorAll("[data-x]")].map((box) => {
                const r1 = (v) => Math.round(v * 10) / 10;
                const g = box.firstElementChild, item = g.firstElementChild, p = item.firstElementChild;
                const ir = item.getBoundingClientRect(), pr = p.getBoundingClientRect();
                return { x: box.dataset.x, w: r1(box.getBoundingClientRect().width), rows: getComputedStyle(g).gridTemplateRows, item: r1(ir.height), content: r1(pr.bottom - ir.top + parseFloat(getComputedStyle(p).marginBottom)), cut: r1(Math.max(0, pr.bottom + parseFloat(getComputedStyle(p).marginBottom) - ir.bottom)) };
            }));
            const setAll = (w) => page.evaluate((w) => { for (const b of document.querySelectorAll("[data-x]")) b.style.inlineSize = `${w}px`; }, w);
            for (const r of await readX()) row({ build: "static", cell: cell.name, case: "x at 360", ...r });
            await setAll(200);
            await frames(page);
            for (const r of await readX()) row({ build: "static", cell: cell.name, case: "x at 200, two frames after", ...r });
            await sleep(1000);
            for (const r of await readX()) row({ build: "static", cell: cell.name, case: "x at 200, 1 s after", ...r });
            await setAll(360);
            await frames(page);
            for (const r of await readX()) row({ build: "static", cell: cell.name, case: "x back at 360, two frames after", ...r });
            await page.close();
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rec, null, 1));
}
