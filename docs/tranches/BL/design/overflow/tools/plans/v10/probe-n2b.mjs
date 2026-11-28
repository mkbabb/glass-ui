// probe-n2b.mjs <engine> <out.json> <name>=<url> ...
// Where R7-N2 comes from. On Crit5.vue's narrowing cell (`m-shrink`, an open layer in a
// 360 px column), each case on a fresh page narrows the column to 200 px in one step (its own
// transition off) and reads the region's computed row, the wrapper and the body:
//   - "as is": nothing else changed (probe-n2.mjs's case, again);
//   - "row transition off": the region's `transition` set to none before narrowing;
//   - "body nudged": after narrowing, the body's padding-bottom set to 1px for a frame and back;
//   - "row restyled": after narrowing, the region's grid-template-rows set to `auto` for a frame
//     and back to `1fr`, with the region's transition off so the change is not animated.
// Each is read two frames and 1 s after its last change. No gesture. One browser per run, a
// context per cell and build, each closed in finally.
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
    "as is": async () => {},
    "row transition off": async (page) => page.evaluate(() => { document.querySelector('[data-testid="m-shrink"] .configurator-layer-region').style.transition = "none"; }),
};
const AFTER = {
    "body nudged": async (page) => {
        await page.evaluate(() => { document.querySelector('[data-testid="m-shrink"] .configurator-layer-body').style.paddingBottom = "1px"; });
        await frames(page, 1);
        await page.evaluate(() => { document.querySelector('[data-testid="m-shrink"] .configurator-layer-body').style.paddingBottom = ""; });
    },
    "row restyled": async (page) => {
        await page.evaluate(() => { const r = document.querySelector('[data-testid="m-shrink"] .configurator-layer-region'); r.style.transition = "none"; r.style.gridTemplateRows = "auto"; });
        await frames(page, 1);
        await page.evaluate(() => { document.querySelector('[data-testid="m-shrink"] .configurator-layer-region').style.gridTemplateRows = "1fr"; });
    },
};

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const context = await browser.newContext({ viewport: cell.viewport, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                for (const name of [...Object.keys(CASES), ...Object.keys(AFTER)]) {
                    const page = await context.newPage();
                    try {
                        await page.goto(b.url + "/crit5.html", { waitUntil: "load" });
                        await page.evaluate(() => document.fonts.ready);
                        await sleep(900);
                        const before = await read(page);
                        if (CASES[name]) await CASES[name](page);
                        await page.evaluate(() => { const box = document.querySelector('[data-testid="m-shrink"]'); box.style.transition = "none"; box.style.inlineSize = "200px"; });
                        await frames(page);
                        const narrowed = await read(page);
                        if (AFTER[name]) { await sleep(300); await AFTER[name](page); }
                        await frames(page);
                        const at2 = await read(page);
                        await sleep(1000);
                        row({ cell: cell.name, build: b.name, case: name, at360: before, narrowed, twoFrames: at2, oneSecond: await read(page) });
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
