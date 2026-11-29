// probe-n2focus.mjs <engine> <out.json> <name>=<url> ...
// R7-N2 with focus, on Crit5.vue's narrowing cell (`m-shrink`: an open layer holding the four
// rows that shrink, the eight-tab strip last, in a 360 px column). The column is narrowed to
// 200 px in one step; 1 s later the strip's chosen tab is focused from script, and the probe
// reads the cut (the body's foot past the wrapper's), the wrapper's and the column's scrollTop,
// and how much of the tab shows inside the wrapper. One browser per run, a context per cell and
// build, each closed in finally.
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
    const wrap = box.querySelector(".configurator-layer-region > div");
    const body = wrap.firstElementChild;
    const tab = box.querySelector('.segmented-tab[data-active]');
    const w = wrap.getBoundingClientRect(), b = body.getBoundingClientRect();
    const t = tab ? tab.getBoundingClientRect() : null;
    const shown = t ? Math.max(0, Math.min(t.bottom, w.bottom) - Math.max(t.top, w.top)) : null;
    return {
        wrap: r1(w.height), body: r1(b.height), cut: r1(Math.max(0, b.bottom - w.bottom)),
        wrapScrollTop: wrap.scrollTop, colScrollTop: box.scrollTop,
        tab: t ? `${tab.textContent.trim()} ${r1(t.height)} tall, ${r1(shown)} shown` : "no tab",
        focused: tab ? document.activeElement === tab : false,
        bodyTop: r1(b.top - w.top),
    };
});

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const context = await browser.newContext({ viewport: cell.viewport, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                const page = await context.newPage();
                await page.goto(b.url + "/crit5.html", { waitUntil: "load" });
                await page.evaluate(() => document.fonts.ready);
                await sleep(900);
                await page.evaluate(() => {
                    const el = document.querySelector('[data-testid="m-shrink"]');
                    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 80, behavior: "instant" });
                });
                const at360 = await read(page);
                await page.evaluate(() => {
                    const box = document.querySelector('[data-testid="m-shrink"]');
                    box.style.transition = "none";
                    box.style.inlineSize = "200px";
                });
                await sleep(1000);
                const narrowed = await read(page);
                await page.evaluate(() => {
                    const box = document.querySelector('[data-testid="m-shrink"]');
                    const tab = box.querySelector('.segmented-tab[data-active]');
                    tab?.focus();
                });
                await sleep(600);
                const focused = await read(page);
                row({ cell: cell.name, build: b.name, at360, narrowed, focused });
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rec, null, 1));
}
