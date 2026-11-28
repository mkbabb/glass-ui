// probe-v9.mjs <engine> <out.json> <name>=<url> ...
// v9's cells on V9.vue (/sci9.html): the eight-tab strip inside an open ConfiguratorLayer in a
// 200 px column, the first tab chosen (a 150 px sideways swipe begun on the second tab in
// Chromium's 390 touch cell; a 150 px wheel on it at 1440 in both engines: what pans, the strip
// or the column?) and the last tab chosen (is it in view?); a closed layer holding the strip
// and a ConfiguratorRow, then opened by its trigger; a ConfiguratorRow in a 120 px column.
// One browser per run, a context per cell and build, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const [engineName, out, ...specs] = process.argv.slice(2);
const builds = specs.map((s) => { const i = s.indexOf("="); return { name: s.slice(0, i), url: s.slice(i + 1) }; });
const engine = engineName === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = [
    { name: "390t", viewport: { width: 390, height: 844 }, touch: true },
    { name: "1440", viewport: { width: 1440, height: 900 }, touch: false },
];
const rec = { engine: engineName, rows: [] };
const row = (r) => { rec.rows.push(r); console.log(JSON.stringify(r)); };

async function fresh(context, url) {
    const page = await context.newPage();
    await page.goto(url + "/sci9.html", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await sleep(900);
    return page;
}

async function place(page, sel, y = 300) {
    return page.evaluate(([sel, y]) => {
        const el = document.querySelector(sel);
        const r0 = el.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r0.top - y, behavior: "instant" });
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
    }, [sel, y]);
}

async function swipe(cdp, x0, y0, x1, y1, n = 12, gap = 16) {
    const t = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
    await t("touchStart", x0, y0);
    for (let i = 1; i <= n; i++) {
        await t("touchMove", x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
        await sleep(gap);
    }
    await t("touchEnd");
    await sleep(700);
}

// The column, the layer's wrapper and body, and the strip with its selected tab.
const state = (page, id) => page.evaluate((id) => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const col = document.querySelector(`[data-testid="${id}"]`);
    const wrap = col.querySelector(".configurator-layer-region > div");
    const body = col.querySelector(".configurator-layer-body");
    const cs = getComputedStyle(wrap);
    const o = {
        col: `${col.scrollWidth}/${col.clientWidth}`, colSl: col.scrollLeft,
        wrap: `${cs.overflowX}/${cs.overflowY}`, wrapMinW: cs.minWidth, wrapW: r1(wrap.getBoundingClientRect().width),
        bodyW: r1(body.getBoundingClientRect().width), bodyH: r1(body.getBoundingClientRect().height),
        regionH: r1(col.querySelector(".configurator-layer-region").getBoundingClientRect().height),
    };
    const s = col.querySelector(".segmented-tabs");
    if (s) {
        const sr = s.getBoundingClientRect();
        const a = s.querySelector(".segmented-tab[data-active]");
        const ar = a.getBoundingClientRect();
        const inside = Math.max(0, Math.min(ar.right, sr.right) - Math.max(ar.left, sr.left));
        o.strip = { w: r1(sr.width), sw: s.scrollWidth, cw: s.clientWidth, flag: s.hasAttribute("data-overflow"), ox: getComputedStyle(s).overflowX, sl: r1(s.scrollLeft), share: Math.round((inside / ar.width) * 100) };
    }
    const rowEl = col.querySelector(".configurator-row");
    if (rowEl) {
        o.rowW = r1(rowEl.getBoundingClientRect().width);
        o.parts = [...rowEl.querySelectorAll(".truncate")].map((x) => ({ text: x.textContent.trim().slice(0, 20), w: r1(x.getBoundingClientRect().width), sw: x.scrollWidth, truncated: x.scrollWidth > x.clientWidth }));
    }
    return o;
}, id);

// The centre of the part of the second tab that shows (inside the strip and the column), for
// a gesture begun on a tab that is not chosen: a strip that scrolls cuts that tab at its edge.
const tab2 = (page, id) => page.evaluate((id) => {
    const col = document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect();
    const s = document.querySelector(`[data-testid="${id}"] .segmented-tabs`).getBoundingClientRect();
    const t = document.querySelectorAll(`[data-testid="${id}"] .segmented-tab`)[1].getBoundingClientRect();
    const l = Math.max(t.left, s.left, col.left);
    const r = Math.min(t.right, s.right, col.right);
    return { x: (l + r) / 2, y: t.top + t.height / 2 };
}, id);

const reset = (page, id) => page.evaluate((id) => {
    const col = document.querySelector(`[data-testid="${id}"]`);
    col.scrollTo({ left: 0, behavior: "instant" });
    col.querySelector(".segmented-tabs")?.scrollTo({ left: 0, behavior: "instant" });
}, id);

try {
    var browser = await engine.launch({ headless: true });
    rec.version = browser.version();
    for (const cell of CELLS) {
        for (const b of builds) {
            const context = await browser.newContext({ viewport: cell.viewport, hasTouch: cell.touch, isMobile: cell.touch && engineName === "chromium", deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                const touch = cell.touch && engineName === "chromium";
                const page = await fresh(context, b.url);
                const cdp = touch ? await context.newCDPSession(page) : null;
                const base = { cell: cell.name, build: b.name };

                // The strip in a layer, the first tab chosen: a sideways gesture begun on the second tab.
                {
                    await place(page, '[data-testid="l-first"]');
                    const before = await state(page, "l-first");
                    let swipe150 = null;
                    let wheel150 = null;
                    if (cdp) {
                        const p = await tab2(page, "l-first");
                        await swipe(cdp, p.x, p.y, p.x - 150, p.y);
                        const s = await state(page, "l-first");
                        swipe150 = { stripSl: s.strip.sl, colSl: s.colSl };
                        await reset(page, "l-first");
                        await sleep(300);
                    }
                    if (!cell.touch) {
                        const p = await tab2(page, "l-first");
                        await page.mouse.move(p.x, p.y);
                        await page.mouse.wheel(150, 0);
                        await sleep(800);
                        const s = await state(page, "l-first");
                        wheel150 = { stripSl: s.strip.sl, colSl: s.colSl };
                        await reset(page, "l-first");
                        await sleep(300);
                    }
                    row({ ...base, case: "strip in a layer, first chosen", ...before, swipe150, wheel150 });
                }

                // The strip in a layer, the last tab chosen at load.
                await place(page, '[data-testid="l-last"]');
                row({ ...base, case: "strip in a layer, last chosen", ...(await state(page, "l-last")) });

                // A closed layer, then opened by its trigger.
                {
                    await place(page, '[data-testid="l-closed"]');
                    const closed = await state(page, "l-closed");
                    await page.click('[data-testid="l-closed"] button[aria-controls]');
                    await sleep(1200);
                    const opened = await state(page, "l-closed");
                    row({ ...base, case: "closed layer, then opened", closed, opened });
                }

                // A ConfiguratorRow in a 120 px column.
                await place(page, '[data-testid="l-120"]');
                row({ ...base, case: "row in a 120 px column", ...(await state(page, "l-120")) });

                await page.close();
            } finally {
                await context.close();
            }
        }
    }
} finally {
    if (browser) await browser.close();
    writeFileSync(out, JSON.stringify(rec, null, 1));
}
