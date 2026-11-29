// state.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// The state light's cells for round 2 (the critic's B1 and B2), on the witness page
// (?sp=1). One browser per run; a new context per ground and tree, closed in a finally.
//   select    the selection moves from seat 1 to seat 0 through Vue (window.__spSelect),
//             with the pointer away and with it resting on seat 0. No read of either
//             pseudo-element before the change. Then on every frame: seat 0's ::before
//             (select) and seat 1's (deselect), content and opacity.
//   flash     the same change with the pointer away; on the next frame every transition
//             on seat 0 is finished except a ::before opacity one, which is paused at its
//             start. The seat is captured there and once all are finished: the opacity at
//             the start, and the largest per-pixel luma difference between the two.
//   mount     a selected seat mounted by Vue (window.__spMount): its ::before on every
//             frame from the frame it first exists.
//   card      the plain Card gains aria-selected="true": its ::before on every frame.
//   position  computed `position` of the glass Buttons, the quiet Button, the thumb, a seat
//   touch     a touch context (hasTouch, isMobile): tap the selected seat, wait 0.9 s,
//             read its ::before opacity, `:hover` and `(hover: hover)`.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const engine = flag("--engine", "chromium");
const out = flag("--out");
const grounds = flag("--grounds", "dark-busy,dark-plain,light-busy,light-plain").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];

async function open(ctx, tree, m, g) {
    const page = await ctx.newPage();
    await page.goto(`${urls[tree]}/?sp=1&m=${m}&g=${g}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__spError ?? null);
    if (err) throw new Error(err);
    await page.mouse.move(2, 2).catch(() => {});
    await sleep(900);
    return page;
}
const centreOf = async (page, sel) => { const b = await page.locator(sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };

// Opacity series → the change, the frames that moved, the largest share one sampled frame
// carries, the same resampled on a 60 Hz clock, and the highest value read.
function summarise(rows, key) {
    const ops = rows.map((r) => (r[key].content === "none" ? 0 : parseFloat(r[key].opacity)));
    const ts = rows.map((r) => r.t);
    const first = ops[0]; const last = ops[ops.length - 1]; const total = Math.abs(last - first);
    let largest = 0; let frames = 0; let t0 = null; let t1 = null;
    for (let i = 1; i < ops.length; i++) {
        const d = Math.abs(ops[i] - ops[i - 1]);
        if (d > 1e-4) { frames++; if (t0 === null) t0 = ts[i - 1]; t1 = ts[i]; }
        largest = Math.max(largest, d);
    }
    const at = (t) => {
        if (t <= ts[0]) return ops[0];
        for (let i = 1; i < ts.length; i++) if (t <= ts[i]) { const f = (t - ts[i - 1]) / (ts[i] - ts[i - 1] || 1); return ops[i - 1] + f * (ops[i] - ops[i - 1]); }
        return ops[ops.length - 1];
    };
    let largest60 = 0;
    if (t0 !== null) for (let t = t0; t < t1 + 16.7; t += 16.667) largest60 = Math.max(largest60, Math.abs(at(t + 16.667) - at(t)));
    return {
        from: first, to: last, frames, ms: t0 === null ? 0 : +(t1 - t0).toFixed(1),
        largestShare: total ? +(largest / total).toFixed(3) : (largest > 1e-4 ? "moved with no net change" : 0),
        largestShare60: total ? +(largest60 / total).toFixed(3) : 0,
        max: Math.max(...ops), contents: [...new Set(rows.map((r) => r[key].content))],
        opacities: ops.slice(0, 18).map((o) => +o.toFixed(4)),
    };
}

// Run `action` (a function body, in the page) inside a frame, then read the pseudo of each
// selector on each of the next n frames. No read of the pseudo happens before the action.
const sampleAfter = (page, action, sels, n = 40) => page.evaluate(([action, sels, n]) => new Promise((done) => {
    requestAnimationFrame(() => {
        new Function(action)();
        const rows = []; let k = 0;
        const tick = () => {
            const row = { t: performance.now() };
            for (const [key, s] of Object.entries(sels)) {
                const el = document.querySelector(s);
                if (!el) { row[key] = { content: "none", opacity: "0", absent: true }; continue; }
                const cs = getComputedStyle(el, "::before");
                row[key] = { content: cs.content, opacity: cs.opacity };
            }
            rows.push(row);
            if (++k < n) requestAnimationFrame(tick); else done(rows);
        };
        requestAnimationFrame(tick);
    });
}), [action, sels, n]);

async function flash(page) {
    const box = await page.locator('[data-w="seat"]').boundingBox();
    const start = await page.evaluate(() => new Promise((done) => {
        const el = document.querySelector('[data-w="seat"]');
        requestAnimationFrame(() => {
            window.__spSelect(0);
            requestAnimationFrame(() => requestAnimationFrame(() => {
                const all = el.getAnimations({ subtree: true });
                const t = all.find((a) => a.transitionProperty === "opacity" && (a.effect?.pseudoElement ?? "") === "::before");
                for (const a of all) if (a !== t) a.finish();
                let startOpacity = null;
                if (t) { t.pause(); t.currentTime = 0; startOpacity = getComputedStyle(el, "::before").opacity; }
                done({ transition: !!t, opacityAtStart: startOpacity ?? getComputedStyle(el, "::before").opacity });
            }));
        });
    }));
    await sleep(120);
    const a = PNG.sync.read(await page.screenshot({ clip: box, animations: "allow" }));
    await page.evaluate(() => { for (const x of document.querySelector('[data-w="seat"]').getAnimations({ subtree: true })) x.finish(); });
    await sleep(500);
    const b = PNG.sync.read(await page.screenshot({ clip: box, animations: "allow" }));
    const settled = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="seat"]'), "::before").opacity);
    let max = 0; let over8 = 0;
    for (let i = 0; i < a.data.length; i += 4) { const d = luma(a.data, i) - luma(b.data, i); if (Math.abs(d) > Math.abs(max)) max = d; if (Math.abs(d) > 8) over8++; }
    return { ...start, opacitySettled: settled, maxPixelDelta: +max.toFixed(1), pixelsOver8: over8 };
}

const report = { engine, urls, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        const r = (report.grounds[key] = { base: {}, cure: {} });
        for (const tree of ["base", "cure"]) {
            const t = r[tree];
            let ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            try {
                for (const variant of ["away", "on"]) {
                    const page = await open(ctx, tree, m, g);
                    if (variant === "on") { const [x, y] = await centreOf(page, '[data-w="seat"]'); await page.mouse.move(x, y); await sleep(800); }
                    const rows = await sampleAfter(page, "window.__spSelect(0)", { sel: '[data-w="seat"]', desel: '[data-w="seat-selected"]' });
                    t[`select-${variant}`] = summarise(rows, "sel");
                    t[`deselect-${variant}`] = summarise(rows, "desel");
                    await page.close();
                }
                {
                    const page = await open(ctx, tree, m, g);
                    t.flash = await flash(page);
                    await page.close();
                }
                {
                    const page = await open(ctx, tree, m, g);
                    t.position = await page.evaluate(() => Object.fromEntries(
                        [["icon", '[data-w="icon"]'], ["primary", '[data-w="primary"]'], ["quiet", '[data-w="quiet"]'], ["thumb", '[data-w="slider"] .slider-thumb'], ["seat", '[data-w="seat"]']]
                            .map(([k, s]) => [k, getComputedStyle(document.querySelector(s)).position])));
                    t.mount = summarise(await sampleAfter(page, "window.__spMount(true)", { s: '[data-w="seat-mounted"]' }, 30).then((rows) => rows.filter((row) => !row.s.absent)), "s");
                    t.card = summarise(await sampleAfter(page, 'document.querySelector(\'[data-w="card"]\').setAttribute("aria-selected", "true")', { c: '[data-w="card"]' }), "c");
                    await page.close();
                }
            } finally {
                await ctx.close();
            }
            ctx = await browser.newContext({ viewport: { width: 390, height: 1500 }, deviceScaleFactor: 2, colorScheme: m, hasTouch: true, isMobile: true });
            try {
                const page = await open(ctx, tree, m, g);
                const before = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="seat-selected"]'), "::before").opacity);
                await page.locator('[data-w="seat-selected"]').tap();
                await sleep(900);
                t.touch = await page.evaluate((before) => {
                    const e = document.querySelector('[data-w="seat-selected"]');
                    return { before, after: getComputedStyle(e, "::before").opacity, hoverMatches: e.matches(":hover"), hoverMedia: matchMedia("(hover: hover)").matches };
                }, before);
                await page.close();
            } finally {
                await ctx.close();
            }
        }
        console.log(key, "done");
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
