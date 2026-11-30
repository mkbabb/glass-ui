// crit4.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json>
// The round-4 critic's cells. One browser per run; a new context per tree, scheme and
// cell, each closed in a finally, and the browser closed in a finally.
//   create   ?sp=4: a host whose ::before box is made on an element that already exists
//            (v-show, a rung class added, an emphasis change), pointer away. After the
//            change and with no read of the pseudo before it: the CSS transitions running
//            on each host's ::before and their keyframes, its opacity on every frame for
//            0.5 s, and the settled opacity. With the ::before transition paused at its
//            start and every other transition sent to its end: the brightest pixel's lift
//            over the settled host, and how many device pixels stand over 8 levels.
//   coarse   ?sp=3: a touch context (hasTouch, isMobile) under reduced motion. Each glass
//            Button is held with the mouse for 0.7 s: `(hover: hover)`, `:hover`, the
//            rung, the background colour and the face mean (btnstate.mjs's) at rest and
//            held.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const engine = flag("--engine", "chromium");
const out = flag("--out");
const cellsArg = flag("--cells", "create,coarse").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
const sel = (w) => `[data-w="${w}"]`;
const ACTIONS = {
    show: ["__c4Show", ["c4-vshow-pane", "c4-vshow-card", "c4-vshow-btn", "c4-vshow-held", "c4-vshow-seat", "c4-vshow-seat-plain"]],
    rung: ["__c4Rung", ["c4-class-pane"]],
    emph: ["__c4Emph", ["c4-emph-btn", "c4-emph-held"]],
};
const PRESS = ["primary", "btn-destructive", "icon", "btn-secondary"];

async function open(ctx, tree, sp, m, g) {
    const page = await ctx.newPage();
    await page.goto(`${urls[tree]}/?sp=${sp}&m=${m}&g=${g}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__spError ?? null);
    if (err) throw new Error(err);
    await page.mouse.move(2, 2).catch(() => {});
    await sleep(700);
    return page;
}

async function shot(page, w) {
    const b = await page.locator(sel(w)).first().boundingBox();
    if (!b || b.width === 0) return null;
    const buf = await page.screenshot({ clip: { x: b.x, y: b.y, width: b.width, height: b.height }, animations: "allow" });
    return PNG.sync.read(buf);
}
function lift(a, b) {
    if (!a || !b || a.width !== b.width || a.height !== b.height) return null;
    let max = 0; let over8 = 0;
    for (let i = 0; i < a.data.length; i += 4) {
        const d = luma(a.data, i) - luma(b.data, i);
        if (d > max) max = d;
        if (d > 8) over8 += 1;
    }
    return { maxLift: +max.toFixed(1), over8 };
}

async function create(browser, tree, m) {
    const rows = [];
    for (const [action, [fn, cells]] of Object.entries(ACTIONS)) {
        const ctx = await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 900, height: 700 } });
        try {
            const page = await open(ctx, tree, 4, m, "plain");
            // The change, then every frame for 0.5 s: no read of a pseudo before it.
            const rec = await page.evaluate(async ([fn, cells]) => {
                const els = cells.map((w) => document.querySelector(`[data-w="${w}"]`));
                window[fn](true);
                await Promise.resolve(); await Promise.resolve();
                await new Promise((r) => setTimeout(r, 0));
                const frames = cells.map(() => []);
                let transitions = null;
                const t0 = performance.now();
                while (performance.now() - t0 < 500) {
                    await new Promise((r) => requestAnimationFrame(r));
                    if (transitions === null) {
                        transitions = cells.map((w, i) => document.getAnimations()
                            .filter((a) => a.effect?.target === els[i] && a.effect?.pseudoElement === "::before")
                            .map((a) => ({ name: a.transitionProperty ?? a.animationName ?? a.constructor.name, kf: a.effect.getKeyframes().map((k) => k.opacity ?? null), duration: a.effect.getTiming().duration })));
                    }
                    cells.forEach((w, i) => frames[i].push(+parseFloat(getComputedStyle(els[i], "::before").opacity).toFixed(4)));
                }
                return { frames, transitions };
            }, [fn, cells]);
            await sleep(400);
            const settled = await page.evaluate((cells) => cells.map((w) => {
                const el = document.querySelector(`[data-w="${w}"]`); const cs = getComputedStyle(el, "::before");
                return { content: cs.content, opacity: +parseFloat(cs.opacity).toFixed(4), display: getComputedStyle(el).display, cls: el.className };
            }), cells);
            const settledShots = {};
            for (const w of cells) settledShots[w] = await shot(page, w);
            // Again from the start, with the transitions paused at time 0.
            await page.evaluate(([fn]) => window[fn](false), [fn]);
            await sleep(700);
            await page.evaluate(async ([fn, cells]) => {
                const els = cells.map((w) => document.querySelector(`[data-w="${w}"]`));
                window[fn](true);
                await Promise.resolve(); await Promise.resolve();
                await new Promise((r) => setTimeout(r, 0));
                await new Promise((r) => requestAnimationFrame(r));
                // Each host's ::before transition paused at its start; every other running
                // transition (the host's own fill, border, scale) sent to its end, so the
                // shot differs from the settled host by the ::before alone.
                for (const a of document.getAnimations()) {
                    if (els.includes(a.effect?.target) && a.effect?.pseudoElement === "::before") { a.pause(); a.currentTime = 0; }
                    else { try { a.finish(); } catch { /* an endless animation stays */ } }
                }
            }, [fn, cells]);
            const paused = {};
            for (const w of cells) paused[w] = lift(await shot(page, w), settledShots[w]);
            const pausedOpacity = await page.evaluate((cells) => cells.map((w) => +parseFloat(getComputedStyle(document.querySelector(`[data-w="${w}"]`), "::before").opacity).toFixed(4)), cells);
            cells.forEach((w, i) => {
                const f = rec.frames[i];
                rows.push({ tree, m, action, cell: w, transitions: rec.transitions?.[i] ?? [], first: f.slice(0, 6), max: Math.max(...f), frames: f.length, settled: settled[i], pausedOpacity: pausedOpacity[i], pausedLift: paused[w] });
            });
        } finally { await ctx.close(); }
    }
    return rows;
}

async function faceMean(page, w) {
    const geo = await page.evaluate((s) => {
        const el = document.querySelector(s); const b = el.getBoundingClientRect(); const inset = 2;
        const glyph = el.querySelector("svg"); let g;
        if (glyph) g = glyph.getBoundingClientRect(); else { const r = document.createRange(); r.selectNodeContents(el); g = r.getBoundingClientRect(); }
        return { b: { x: b.x, y: b.y, w: b.width, h: b.height }, inset, hole: { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }, rad: parseFloat(getComputedStyle(el).borderTopLeftRadius) };
    }, sel(w));
    const img = PNG.sync.read(await page.screenshot({ clip: { x: geo.b.x, y: geo.b.y, width: geo.b.w, height: geo.b.h } }));
    const dpr = img.width / geo.b.w; let sum = 0; let n = 0;
    const r = Math.max(0, Math.min(geo.rad, geo.b.h / 2) - geo.inset);
    const fx = geo.b.x + geo.inset; const fy = geo.b.y + geo.inset; const fw = geo.b.w - 2 * geo.inset; const fh = geo.b.h - 2 * geo.inset;
    for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
        const cx = x / dpr + geo.b.x; const cy = y / dpr + geo.b.y;
        if (cx < fx || cx > fx + fw || cy < fy || cy > fy + fh) continue;
        const qx = Math.max(fx + r - cx, cx - (fx + fw - r), 0); const qy = Math.max(fy + r - cy, cy - (fy + fh - r), 0);
        if (r > 0 && (qx / r) ** 2 + (qy / r) ** 2 > 1) continue;
        const h = geo.hole; if (cx > h.x && cx < h.x + h.w && cy > h.y && cy < h.y + h.h) continue;
        sum += luma(img.data, (y * img.width + x) * 4); n += 1;
    }
    return +(sum / n).toFixed(2);
}
const read = (page, w) => page.evaluate((s) => {
    const el = document.querySelector(s); const cs = getComputedStyle(el);
    return { rung: cs.getPropertyValue("--glass-veil-rung").trim(), hoverVeil: cs.getPropertyValue("--button-hover-veil").trim(), bg: cs.backgroundColor, hover: el.matches(":hover"), active: el.matches(":active"), hoverMedia: matchMedia("(hover: hover)").matches, prm: matchMedia("(prefers-reduced-motion: reduce)").matches };
}, sel(w));

async function coarse(browser, tree, m, g) {
    const rows = [];
    const ctx = await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 900, height: 1100 }, hasTouch: true, isMobile: engine === "chromium" ? true : undefined, reducedMotion: "reduce" });
    try {
        const page = await open(ctx, tree, 3, m, g);
        for (const w of PRESS) {
            await page.mouse.move(2, 2); await sleep(300);
            const rest = await read(page, w); const restFace = await faceMean(page, w);
            const b = await page.locator(sel(w)).first().boundingBox();
            await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(300);
            const hov = await read(page, w); const hovFace = await faceMean(page, w);
            await page.mouse.down(); await sleep(700);
            const held = await read(page, w); const heldFace = await faceMean(page, w);
            await page.mouse.up(); await sleep(200);
            rows.push({ tree, m, g, cell: w, rest, hov, held, face: { rest: restFace, hov: hovFace, held: heldFace, heldMinusRest: +(heldFace - restFace).toFixed(2), hovMinusRest: +(hovFace - restFace).toFixed(2) } });
        }
    } finally { await ctx.close(); }
    return rows;
}

const result = { engine, version: null, create: [], coarse: [] };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    result.version = browser.version();
    for (const tree of ["base", "cure"]) for (const m of ["dark", "light"]) {
        if (cellsArg.includes("create")) result.create.push(...await create(browser, tree, m));
        if (cellsArg.includes("coarse")) for (const g of ["busy", "plain"]) result.coarse.push(...await coarse(browser, tree, m, g));
        console.log(tree, m, new Date().toISOString());
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
