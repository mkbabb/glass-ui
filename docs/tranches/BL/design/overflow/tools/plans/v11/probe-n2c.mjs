// probe-n2c.mjs <engine> <out.json> <name>=<url> ...
// R7-N2's root, on Crit5.vue's narrowing cell (`m-shrink`, an open layer holding the four rows
// that shrink, in a 360 px column). Each case, on a fresh page, sets one candidate style on the
// layer's region or wrapper after load, waits two frames, then narrows the column to 200 px in
// one step (its own transition off) or with its 400 ms transition, and reads the region's
// computed row, the wrapper and the body two frames and 1 s after:
//   - "as is": no style set;
//   - "region columns minmax(0, 1fr)": the region's one column given a floor of 0 and the
//     region's width (Tailwind `grid-cols-1`);
//   - "region columns 100%";
//   - "region rows minmax(0, 1fr)" in place of `1fr`;
//   - "wrapper align-self start" (for the cause only: a wrapper that is not stretched does not
//     collapse with the row, so it is no cure);
//   - "wrapper align-self start, max-height 100%": a wrapper that is not stretched but is capped
//     at its row, so that it still collapses with a `0fr` row.
// Each case is then closed by its trigger and opened again (the wrapper's height after each,
// 1.2 s later), so a candidate that breaks the collapse shows it. The first and the last
// candidates are also read narrowed with the transition. No gesture. One browser per run, a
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
    return { box: r1(box.getBoundingClientRect().width), cols: getComputedStyle(region).gridTemplateColumns, row: getComputedStyle(region).gridTemplateRows, wrap: r1(wr.height), body: r1(br.height), cut: r1(Math.max(0, br.bottom - wr.bottom)), cont: `${box.scrollWidth}/${box.clientWidth}` };
});
const frames = (page, n = 2) => page.evaluate((n) => new Promise((r) => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

const CASES = {
    "as is": null,
    "region columns minmax(0, 1fr)": ["region", { gridTemplateColumns: "minmax(0, 1fr)" }],
    "region columns 100%": ["region", { gridTemplateColumns: "100%" }],
    "region rows minmax(0, 1fr)": ["region", { gridTemplateRows: "minmax(0, 1fr)" }],
    "wrapper align-self start": ["wrap", { alignSelf: "start" }],
    "wrapper align-self start, max-height 100%": ["wrap", { alignSelf: "start", maxHeight: "100%" }],
};

const setOne = (page, c) => page.evaluate((c) => {
    if (!c) return;
    const region = document.querySelector('[data-testid="m-shrink"] .configurator-layer-region');
    Object.assign((c[0] === "region" ? region : region.firstElementChild).style, c[1]);
}, c);
const toggle = async (page) => {
    await page.locator('[data-testid="m-shrink"] .configurator-layer [aria-expanded]').first().click();
    await sleep(1200);
    return page.evaluate(() => {
        const r1 = (v) => Math.round(v * 10) / 10;
        const region = document.querySelector('[data-testid="m-shrink"] .configurator-layer-region');
        const wrap = region.firstElementChild;
        return { state: region.getAttribute("data-state"), row: getComputedStyle(region).gridTemplateRows, wrap: r1(wrap.getBoundingClientRect().height), body: r1(wrap.firstElementChild.getBoundingClientRect().height) };
    });
};

async function narrow(page, transition) {
    await page.evaluate((transition) => {
        const box = document.querySelector('[data-testid="m-shrink"]');
        if (!transition) box.style.transition = "none";
        box.style.inlineSize = "200px";
    }, transition);
    if (transition) await sleep(450);
}

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const context = await browser.newContext({ viewport: cell.viewport, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                const runs = [...Object.keys(CASES).map((k) => [k, false]), ["as is", true], ["region columns minmax(0, 1fr)", true], ["wrapper align-self start, max-height 100%", true]];
                for (const [name, transition] of runs) {
                    const page = await context.newPage();
                    try {
                        await page.goto(b.url + "/crit5.html", { waitUntil: "load" });
                        await page.evaluate(() => document.fonts.ready);
                        await sleep(900);
                        await setOne(page, CASES[name]);
                        await frames(page);
                        const at360 = await read(page);
                        await narrow(page, transition);
                        await frames(page);
                        const twoFrames = await read(page);
                        await sleep(1000);
                        const oneSecond = await read(page);
                        const closed = await toggle(page);
                        const reopened = await toggle(page);
                        row({ cell: cell.name, build: b.name, case: name, narrowed: transition ? "with its transition" : "in one step", at360, twoFrames, oneSecond, closed, reopened });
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
