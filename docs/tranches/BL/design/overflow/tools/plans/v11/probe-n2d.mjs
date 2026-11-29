// probe-n2d.mjs <engine> <out.json> <name>=<url> ...
// R7-N2's row form, read so that no restyle lands between the narrowing and the readings, on
// Crit5.vue's narrowing cell (`m-shrink`: an open layer holding the four rows that shrink, the
// eight-tab strip last, in a 360 px column). Each case, on a fresh page, sets one form of the
// region's open row, waits 1 s for it to settle, narrows the column to 200 px in one step (its
// own transition off), and reads the region's computed row, the wrapper and the body two frames,
// 1 s and 3 s after:
//   - "1fr, region transition off": the row as built, the region's transition off;
//   - "minmax(0, 1fr), region transition off": the row given a floor of 0 from the start;
//   - "minmax(0, 1fr), region transition on": the same with the reveal's transition left on;
//   - "auto, region transition off": a row that is not flexible.
// The minmax case with its transition on is then shut and opened again by script as a site's
// reveal would be built on it (minmax(0, 0fr) <-> minmax(0, 1fr)), the wrapper's height read in
// every frame for 600 ms each way, to see whether that pair still glides. No gesture. One
// browser per run, a context per cell and build, each closed in finally.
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

const read = (page) => page.evaluate(() => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const box = document.querySelector('[data-testid="m-shrink"]');
    const region = box.querySelector(".configurator-layer-region");
    const wrap = region.firstElementChild;
    const body = wrap.firstElementChild;
    const wr = wrap.getBoundingClientRect(), br = body.getBoundingClientRect();
    return { box: r1(box.getBoundingClientRect().width), row: getComputedStyle(region).gridTemplateRows, wrap: r1(wr.height), body: r1(br.height), cut: r1(Math.max(0, br.bottom - wr.bottom)) };
});
const frames = (page, n = 2) => page.evaluate((n) => new Promise((r) => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

const CASES = {
    "1fr, region transition off": { rows: null, transition: "none" },
    "minmax(0, 1fr), region transition off": { rows: "minmax(0, 1fr)", transition: "none" },
    "minmax(0, 1fr), region transition on": { rows: "minmax(0, 1fr)", transition: null },
    "auto, region transition off": { rows: "auto", transition: "none" },
};

const setForm = (page, c) => page.evaluate((c) => {
    const region = document.querySelector('[data-testid="m-shrink"] .configurator-layer-region');
    if (c.transition) region.style.transition = c.transition;
    if (c.rows) region.style.gridTemplateRows = c.rows;
}, c);

// Sets the region's row to `to` and reads the wrapper's height in every frame for `ms`.
const glide = (page, to, ms) => page.evaluate(({ to, ms }) => new Promise((resolve) => {
    const region = document.querySelector('[data-testid="m-shrink"] .configurator-layer-region');
    const wrap = region.firstElementChild;
    const hs = [];
    const t0 = performance.now();
    region.style.gridTemplateRows = to;
    const f = () => {
        hs.push(Math.round(wrap.getBoundingClientRect().height * 10) / 10);
        if (performance.now() - t0 < ms) requestAnimationFrame(f);
        else {
            let moving = 0;
            for (let i = 1; i < hs.length; i++) if (Math.abs(hs[i] - hs[i - 1]) > 0.05) moving++;
            const steps = hs.slice(1).map((h, i) => Math.abs(h - hs[i]));
            resolve({ to, frames: hs.length, first: hs[0], last: hs[hs.length - 1], movingFrames: moving, maxStep: Math.round(Math.max(0, ...steps) * 10) / 10, transition: getComputedStyle(region).transition });
        }
    };
    requestAnimationFrame(f);
}), { to, ms });

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const context = await browser.newContext({ viewport: cell.viewport, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                for (const name of Object.keys(CASES)) {
                    const page = await context.newPage();
                    try {
                        await page.goto(b.url + "/crit5.html", { waitUntil: "load" });
                        await page.evaluate(() => document.fonts.ready);
                        await sleep(900);
                        await setForm(page, CASES[name]);
                        await sleep(1000);
                        const at360 = await read(page);
                        await page.evaluate(() => {
                            const box = document.querySelector('[data-testid="m-shrink"]');
                            box.style.transition = "none";
                            box.style.inlineSize = "200px";
                        });
                        await frames(page);
                        const twoFrames = await read(page);
                        await sleep(1000);
                        const oneSecond = await read(page);
                        await sleep(2000);
                        const threeSeconds = await read(page);
                        const r = { cell: cell.name, build: b.name, case: name, at360, twoFrames, oneSecond, threeSeconds };
                        if (name === "minmax(0, 1fr), region transition on") {
                            r.shut = await glide(page, "minmax(0, 0fr)", 600);
                            r.opened = await glide(page, "minmax(0, 1fr)", 600);
                        }
                        row(r);
                    } finally {
                        await page.close();
                    }
                }
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rec, null, 1));
