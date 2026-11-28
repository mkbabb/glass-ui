// probe-crit5.mjs <engine> <out.json> <name>=<url> ...
// The sixth critic's probe (2026-11-28, on v9), on Crit5.vue (/crit5.html). For each cell:
// the container's scroll extent, each layer, body and region wrapper, the rows that shrink,
// the strip and the bounded port. The narrowing column is sampled in each frame of its
// 400 ms transition. Chromium's 390 cell swipes by CDP touch; elsewhere a 150 px wheel.
// One browser per run, a context per cell and build, each closed in finally.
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
const IDS = ["m-col200", "m-nested", "m-flexrow", "m-gridauto", "m-fit", "m-bounded", "m-closed-wide", "m-wide"];
const rec = { engine: engineName, rows: [] };
const row = (r) => { rec.rows.push(r); console.log(JSON.stringify(r)); };

const state = (page, id) => page.evaluate((id) => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const box = document.querySelector(`[data-testid="${id}"]`);
    const w = (el) => r1(el.getBoundingClientRect().width);
    const o = { cont: `${box.scrollWidth}/${box.clientWidth}`, contH: `${box.scrollHeight}/${box.clientHeight}`, sl: box.scrollLeft };
    o.layers = [...box.querySelectorAll(".configurator-layer")].map(w);
    o.bodies = [...box.querySelectorAll(".configurator-layer-body")].map(w);
    o.wraps = [...box.querySelectorAll(".configurator-layer-region > div")].map((el) => {
        const cs = getComputedStyle(el);
        return `${cs.overflowX}/${cs.overflowY} min ${cs.minWidth} h ${r1(el.getBoundingClientRect().height)}`;
    });
    const cut = (el) => `${el.clientWidth}/${el.scrollWidth}`;
    o.parts = [...box.querySelectorAll(".configurator-row .truncate"), ...box.querySelectorAll('[data-probe="trunc"]')].slice(0, 4).map(cut);
    const dd = box.querySelector('[data-probe="dd"]');
    if (dd) { const r = dd.getBoundingClientRect(); o.dd = `${r1(r.width)}x${r1(r.height)}`; }
    const s = box.querySelector(".segmented-tabs");
    if (s) o.strip = { w: w(s), cw: s.clientWidth, sw: s.scrollWidth, flag: s.hasAttribute("data-overflow"), ox: getComputedStyle(s).overflowX, sl: Math.round(s.scrollLeft) };
    const port = box.querySelector('[data-probe="port"]');
    if (port) o.port = `${port.clientHeight}/${port.scrollHeight}`;
    // Anything in the cell past the container's right edge (a row that runs out).
    const edge = box.getBoundingClientRect().right;
    o.past = r1(Math.max(0, ...[...box.querySelectorAll("*")].map((el) => el.getBoundingClientRect().right - edge)));
    return o;
}, id);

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

// A sideways gesture begun at the centre of `target` inside cell `id`: what moved?
async function sideways(page, cdp, id, target, touch) {
    await place(page, `[data-testid="${id}"] ${target}`);
    // The centre of the part of the target that shows: inside the cell and inside its strip.
    const { x, y } = await page.evaluate(([id, target]) => {
        const box = document.querySelector(`[data-testid="${id}"]`);
        const el = box.querySelector(target);
        let r = el.getBoundingClientRect();
        let l = r.left, rt = r.right;
        for (const c of [box, el.closest(".segmented-tabs")]) {
            if (!c) continue;
            const cr = c.getBoundingClientRect();
            l = Math.max(l, cr.left); rt = Math.min(rt, cr.right);
        }
        return { x: (l + rt) / 2, y: r.top + r.height / 2 };
    }, [id, target]);
    const read = () => page.evaluate((id) => {
        const box = document.querySelector(`[data-testid="${id}"]`);
        const s = box.querySelector(".segmented-tabs");
        return { col: Math.round(box.scrollLeft), strip: s ? Math.round(s.scrollLeft) : null };
    }, id);
    const before = await read();
    if (touch) await swipe(cdp, x + 40, y, x - 110, y);
    else { await page.mouse.move(x, y); await page.mouse.wheel(150, 0); await sleep(700); }
    const after = await read();
    return { col: after.col - before.col, strip: after.strip === null ? null : after.strip - before.strip };
}

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const touch = cell.touch && engineName === "chromium";
            const context = await browser.newContext({ viewport: cell.viewport, hasTouch: cell.touch, isMobile: touch, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                const page = await context.newPage();
                await page.goto(b.url + "/crit5.html", { waitUntil: "load" });
                await page.evaluate(() => document.fonts.ready);
                await sleep(900);
                for (const id of IDS) row({ cell: cell.name, build: b.name, case: id, ...(await state(page, id)) });
                // The narrowing column: 360 px, then 200 px over 400 ms, read in every frame.
                row({ cell: cell.name, build: b.name, case: "m-shrink at 360", ...(await state(page, "m-shrink")) });
                const frames = await page.evaluate(() => new Promise((done) => {
                    const box = document.querySelector('[data-testid="m-shrink"]');
                    const s = box.querySelector(".segmented-tabs");
                    const trunc = box.querySelector('[data-probe="trunc"]');
                    const out = [];
                    const t0 = performance.now();
                    box.style.inlineSize = "200px";
                    const tick = () => {
                        out.push(`${Math.round(performance.now() - t0)}:${box.clientWidth}:${box.scrollWidth}:${s.clientWidth}:${s.hasAttribute("data-overflow") ? 1 : 0}:${trunc.clientWidth}`);
                        if (performance.now() - t0 < 700) requestAnimationFrame(tick);
                        else done(out);
                    };
                    requestAnimationFrame(tick);
                }));
                const worst = Math.max(...frames.map((f) => { const [, cw, sw] = f.split(":").map(Number); return sw - cw; }));
                row({ cell: cell.name, build: b.name, case: "m-shrink frames", n: frames.length, worstRange: worst, first: frames[0], last: frames[frames.length - 1], frames: frames.join(" ") });
                row({ cell: cell.name, build: b.name, case: "m-shrink at 200", ...(await state(page, "m-shrink")) });
                // Sideways gestures.
                const cdp = touch ? await context.newCDPSession(page) : null;
                const g = {};
                g.colRow = await sideways(page, cdp, "m-col200", ".configurator-row", touch);
                g.colStrip = await sideways(page, cdp, "m-col200", ".segmented-tab:not([data-active])", touch);
                g.nestedRow = await sideways(page, cdp, "m-nested", ".configurator-layer-body .configurator-layer-body .configurator-row", touch);
                g.wide = await sideways(page, cdp, "m-wide", ".configurator-layer-body > div", touch);
                row({ cell: cell.name, build: b.name, case: "gestures", by: touch ? "touch" : "wheel", ...g });
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rec, null, 1));
