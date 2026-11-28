// probe-n2.mjs <engine> <out.json> <name>=<url> ...
// The sixth critic's N2 on Crit5.vue (/crit5.html): an open ConfiguratorLayer whose column
// narrows while it is open. For the layer in the `m-shrink` cell (360 px, `transition:
// inline-size 400ms linear`) it reads the region's computed row, the region, the wrapper and
// the body (the body's own laid-out height), and how far the body runs below the wrapper:
//   - narrowed to 200 px with the transition, 300 ms, 1 s and 3 s after the transition ends;
//   - then closed and opened again by its trigger, read 1.5 s after each;
//   - on a fresh page, narrowed in one step with the transition off, two frames and 1 s later;
//   - on a fresh page, narrowed with the transition, then widened back to 360 px with it;
//   - for reference the same rows laid out at 200 px from load (`m-col200`).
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

const read = (page, id) => page.evaluate((id) => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const box = document.querySelector(`[data-testid="${id}"]`);
    const layer = box.querySelector(".configurator-layer");
    const region = layer.querySelector(":scope > .configurator-layer-region");
    const wrap = region.firstElementChild;
    const body = wrap.firstElementChild;
    const wr = wrap.getBoundingClientRect(), br = body.getBoundingClientRect();
    const s = body.querySelector(".segmented-tabs");
    return {
        box: r1(box.getBoundingClientRect().width),
        open: layer.getAttribute("data-state"),
        row: getComputedStyle(region).gridTemplateRows,
        region: r1(region.getBoundingClientRect().height),
        wrap: r1(wr.height),
        body: r1(br.height),
        cut: r1(Math.max(0, br.bottom - wr.bottom)),
        stripBelow: s ? r1(Math.max(0, s.getBoundingClientRect().bottom - wr.bottom)) : null,
        cont: `${box.scrollHeight}/${box.clientHeight}`,
    };
}, id);

const setWidth = (page, px, instant) => page.evaluate(([px, instant]) => {
    const box = document.querySelector('[data-testid="m-shrink"]');
    if (instant) box.style.transition = "none";
    box.style.inlineSize = `${px}px`;
}, [px, instant]);

async function fresh(context, url) {
    const page = await context.newPage();
    await page.goto(url + "/crit5.html", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await sleep(900);
    return page;
}

async function toggle(page) {
    await page.locator('[data-testid="m-shrink"] .configurator-layer [aria-expanded]').first().click();
    await sleep(1500);
}

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const context = await browser.newContext({ viewport: cell.viewport, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                const base = { cell: cell.name, build: b.name };
                let page = await fresh(context, b.url);
                row({ ...base, case: "laid out at 200 from load (m-col200)", ...(await read(page, "m-col200")) });
                row({ ...base, case: "at 360", ...(await read(page, "m-shrink")) });
                await setWidth(page, 200, false);
                await sleep(700);
                row({ ...base, case: "narrowed, 300 ms after", ...(await read(page, "m-shrink")) });
                await sleep(700);
                row({ ...base, case: "narrowed, 1 s after", ...(await read(page, "m-shrink")) });
                await sleep(2000);
                row({ ...base, case: "narrowed, 3 s after", ...(await read(page, "m-shrink")) });
                await toggle(page);
                row({ ...base, case: "then closed", ...(await read(page, "m-shrink")) });
                await toggle(page);
                row({ ...base, case: "then opened again", ...(await read(page, "m-shrink")) });
                await page.close();

                page = await fresh(context, b.url);
                await setWidth(page, 200, true);
                await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
                row({ ...base, case: "narrowed in one step, two frames after", ...(await read(page, "m-shrink")) });
                await sleep(1000);
                row({ ...base, case: "narrowed in one step, 1 s after", ...(await read(page, "m-shrink")) });
                await page.close();

                page = await fresh(context, b.url);
                await setWidth(page, 200, false);
                await sleep(1400);
                row({ ...base, case: "narrowed (second page), 1 s after", ...(await read(page, "m-shrink")) });
                await setWidth(page, 360, false);
                await sleep(1400);
                row({ ...base, case: "widened back to 360, 1 s after", ...(await read(page, "m-shrink")) });
                await page.close();
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rec, null, 1));
