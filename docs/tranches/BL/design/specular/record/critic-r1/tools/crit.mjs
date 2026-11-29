// crit.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// The critic's probe on the build seat's witness page (?sp=1). One browser per run; a
// new context per ground and tree, closed in a finally. Cells:
//   restDiff     the whole page at rest, base against cure, pixel by pixel (any channel > 2)
//   transitions  computed transition-property and -duration on each hover host
//   deselect     the selected seat loses its state (as DockControl's `active` false does):
//                its ::before content and opacity on every frame
//   select       a plain seat gains the state: the same read
//   vertical     the selected seat in a `.glass-dock.vertical` (its leading accent bar is
//                the seat's ::before): computed paint at rest and hovered
//   selHover     the selected seat's mean luma, rest against hovered
//   destructive  a destructive-tone primary Button (a clone of the page's primary):
//                mean luma, rest against hovered
//   touch        a touch context (hasTouch, isMobile): tap the selected seat, then read
//                its ::before opacity, `:hover` and `(hover: hover)`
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
const boxOf = (page, sel) => page.locator(sel).first().boundingBox();
async function meanLuma(page, sel) {
    const b = await boxOf(page, sel);
    const img = PNG.sync.read(await page.screenshot({ clip: b, animations: "allow" }));
    let s = 0; for (let i = 0; i < img.data.length; i += 4) s += luma(img.data, i);
    return s / (img.data.length / 4);
}
async function hoverDelta(page, sel) {
    await page.mouse.move(2, 2); await sleep(700);
    const rest = await meanLuma(page, sel);
    const b = await boxOf(page, sel);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(700);
    const hov = await meanLuma(page, sel);
    await page.mouse.move(2, 2); await sleep(600);
    return { rest: +rest.toFixed(2), hover: +hov.toFixed(2), delta: +(hov - rest).toFixed(2) };
}
// Sample `::before` content/opacity (and the host's background-color) on every frame,
// applying `mutate` (a function body run in the page) at frame 3.
async function sampleMutation(page, sel, mutate, n = 40) {
    return page.evaluate(([sel, mutate, n]) => new Promise((done) => {
        const el = document.querySelector(sel);
        const fn = new Function("el", mutate);
        const rows = []; let k = 0;
        const tick = () => {
            if (k === 3) fn(el);
            const cs = getComputedStyle(el, "::before");
            rows.push({ t: +performance.now().toFixed(1), content: cs.content, opacity: cs.opacity, host: getComputedStyle(el).backgroundColor });
            if (++k < n) requestAnimationFrame(tick); else done(rows);
        };
        requestAnimationFrame(tick);
    }), [sel, mutate, n]);
}
const summarise = (rows) => {
    const ops = rows.map((r) => (r.content === "none" ? 0 : parseFloat(r.opacity)));
    const first = ops[0]; const last = ops[ops.length - 1]; const total = Math.abs(last - first);
    let largest = 0; let frames = 0;
    for (let i = 1; i < ops.length; i++) { const d = Math.abs(ops[i] - ops[i - 1]); if (d > 1e-4) frames++; largest = Math.max(largest, d); }
    return { from: first, to: last, frames, largestShare: total ? +(largest / total).toFixed(3) : 0, contents: [...new Set(rows.map((r) => r.content))], opacities: ops.slice(0, 14) };
};

const report = { engine, urls, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        const r = (report.grounds[key] = { base: {}, cure: {} });
        const shots = {};
        for (const tree of ["base", "cure"]) {
            const t = r[tree];
            const mk = () => browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            let ctx = await mk();
            try {
                let page = await open(ctx, tree, m, g);
                shots[tree] = PNG.sync.read(await page.screenshot({ fullPage: false, animations: "allow" }));
                t.rects = await page.evaluate(() => [...document.querySelectorAll("[data-w]")].map((e) => { const b = e.getBoundingClientRect(); return [e.dataset.w, b.x, b.y, b.width, b.height]; }));
                t.transitions = await page.evaluate(() => {
                    const chip = document.createElement("span");
                    chip.className = "glass-chip glass-capsule glass-chip--interactive glass-capsule-hover focus-ring";
                    chip.dataset.mode = "selectable"; chip.dataset.w = "chip"; chip.textContent = "Chip";
                    document.querySelector(".sp-row").appendChild(chip);
                    const pick = { select: '[data-w="select"]', tile: '[data-w="tile"]', tileOn: '[data-w="tile-on"]', primary: '[data-w="primary"]', icon: '[data-w="icon"]', seat: '[data-w="seat"]', chip: '[data-w="chip"]', sliderRange: '[data-w="slider"] .slider-range', thumb: '[data-w="slider"] .slider-thumb' };
                    const o = {};
                    for (const [k, s] of Object.entries(pick)) { const e = document.querySelector(s); if (!e) { o[k] = null; continue; } const cs = getComputedStyle(e); o[k] = { property: cs.transitionProperty, duration: cs.transitionDuration }; }
                    chip.remove();
                    return o;
                });
                t.selHover = await hoverDelta(page, '[data-w="seat-selected"]');
                // a destructive-tone primary Button, cloned beside the page's primary
                await page.evaluate(() => { const p = document.querySelector('[data-w="primary"]'); const c = p.cloneNode(true); c.dataset.tone = "destructive"; c.dataset.w = "destructive"; p.after(c); });
                await sleep(300);
                t.destructive = await hoverDelta(page, '[data-w="destructive"]');
                // the vertical dock's accent bar on the selected seat
                t.vertical = await page.evaluate(() => {
                    document.querySelector(".glass-dock").classList.add("vertical");
                    const e = document.querySelector('[data-w="seat-selected"]');
                    const cs = getComputedStyle(e, "::before");
                    return { content: cs.content, width: cs.width, height: cs.height, opacity: cs.opacity, mask: cs.maskImage.slice(0, 70), bg: cs.backgroundColor, image: cs.backgroundImage.slice(0, 40), blend: cs.mixBlendMode, left: cs.left };
                });
                {
                    const b = await boxOf(page, '[data-w="seat-selected"]');
                    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(700);
                    t.vertical.hoveredOpacity = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="seat-selected"]'), "::before").opacity);
                    await page.mouse.move(2, 2); await sleep(400);
                }
                await page.close();
                page = await open(ctx, tree, m, g);
                t.deselect = summarise(await sampleMutation(page, '[data-w="seat-selected"]', 'el.setAttribute("aria-pressed","false"); el.removeAttribute("data-active"); el.classList.remove("glass-capsule");'));
                t.select = summarise(await sampleMutation(page, '[data-w="seat"]', 'el.setAttribute("aria-pressed","true"); el.setAttribute("data-active",""); el.classList.add("glass-capsule");'));
                await page.close();
            } finally {
                await ctx.close();
            }
            // touch: tap the selected seat, read what a phone would show afterwards
            ctx = await browser.newContext({ viewport: { width: 390, height: 1500 }, deviceScaleFactor: 2, colorScheme: m, hasTouch: true, isMobile: engine !== "firefox" });
            try {
                const page = await open(ctx, tree, m, g);
                const before = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="seat-selected"]'), "::before").opacity);
                await page.locator('[data-w="seat-selected"]').tap();
                await sleep(900);
                t.touch = await page.evaluate((before) => {
                    const e = document.querySelector('[data-w="seat-selected"]');
                    return { before, after: getComputedStyle(e, "::before").opacity, content: getComputedStyle(e, "::before").content, hoverMatches: e.matches(":hover"), hoverMedia: matchMedia("(hover: hover)").matches };
                }, before);
            } finally {
                await ctx.close();
            }
        }
        // restDiff: base against cure at rest
        const a = shots.base; const b = shots.cure;
        let changed = 0; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
        const perW = {};
        for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
            const i = (y * a.width + x) * 4;
            if (Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2])) > 2) {
                changed++; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
                const cx = x / 2; const cy = y / 2;
                const hit = r.base.rects.find(([, rx, ry, rw, rh]) => cx >= rx && cx <= rx + rw && cy >= ry && cy <= ry + rh);
                const k = hit ? hit[0] : "(page)"; perW[k] = (perW[k] ?? 0) + 1;
            }
        }
        r.restDiff = { changed, bbox: changed ? [x0 / 2, y0 / 2, x1 / 2, y1 / 2] : null, perW };
        delete r.base.rects; delete r.cure.rects;
        console.log(key, "done");
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
