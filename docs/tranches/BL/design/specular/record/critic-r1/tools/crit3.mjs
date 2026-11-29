// crit3.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// Selection changes on a dock seat with no style read of the pseudo before the change,
// the way a Vue re-render reaches it. One browser; one context per ground and tree,
// closed in a finally.
//   select    a plain seat gains the state (aria-pressed, data-active, .glass-capsule) in
//             one task; then ::before content and opacity on each of the next frames, and
//             the CSS transitions running on the seat at the first frame
//   flash     the same change, with the ::before opacity transition (if one starts) paused
//             at its start: the seat's mean luma there, against the seat settled selected
//   position  computed `position` of the glass Buttons and the Slider thumb
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const engine = flag("--engine", "chromium");
const out = flag("--out");
const grounds = flag("--grounds", "dark-plain,light-plain").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
const SELECT = 'el.setAttribute("aria-pressed","true"); el.setAttribute("data-active",""); el.classList.add("glass-capsule");';

async function open(ctx, tree, m, g) {
    const page = await ctx.newPage();
    await page.goto(`${urls[tree]}/?sp=1&m=${m}&g=${g}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
    await page.mouse.move(2, 2);
    await sleep(900);
    return page;
}
async function meanLuma(page, sel) {
    const b = await page.locator(sel).first().boundingBox();
    const img = PNG.sync.read(await page.screenshot({ clip: b, animations: "allow" }));
    let s = 0; for (let i = 0; i < img.data.length; i += 4) s += luma(img.data, i);
    return +(s / (img.data.length / 4)).toFixed(2);
}

const report = { engine, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const key of grounds) {
        const [m, g] = key.split("-");
        report.grounds[key] = {};
        for (const tree of ["base", "cure"]) {
            const r = (report.grounds[key][tree] = {});
            const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
            try {
                let page = await open(ctx, tree, m, g);
                r.position = await page.evaluate(() => {
                    const o = {};
                    for (const [k, s] of [["icon", '[data-w="icon"]'], ["primary", '[data-w="primary"]'], ["thumb", '[data-w="slider"] .slider-thumb'], ["seat", '[data-w="seat"]']]) {
                        const e = document.querySelector(s); o[k] = e ? getComputedStyle(e).position : null;
                    }
                    return o;
                });
                r.select = await page.evaluate((mutate) => new Promise((done) => {
                    const el = document.querySelector('[data-w="seat"]');
                    requestAnimationFrame(() => {
                        new Function("el", mutate)(el);
                        const rows = []; let k = 0;
                        const tick = () => {
                            const cs = getComputedStyle(el, "::before");
                            const anims = k === 0 ? el.getAnimations({ subtree: true }).map((a) => `${a.constructor.name}:${a.transitionProperty ?? ""}:${a.effect?.pseudoElement ?? ""}`) : undefined;
                            rows.push({ content: cs.content, opacity: cs.opacity, anims });
                            if (++k < 16) requestAnimationFrame(tick); else done(rows);
                        };
                        requestAnimationFrame(tick);
                    });
                }), SELECT);
                await page.close();
                // flash: pause the ::before opacity transition at its start (if one runs)
                page = await open(ctx, tree, m, g);
                r.flash = await page.evaluate((mutate) => new Promise((done) => {
                    const el = document.querySelector('[data-w="seat"]');
                    requestAnimationFrame(() => {
                        new Function("el", mutate)(el);
                        requestAnimationFrame(() => {
                            const all = el.getAnimations({ subtree: true });
                            const t = all.find((a) => a.transitionProperty === "opacity" && (a.effect?.pseudoElement ?? "") === "::before");
                            for (const a of all) if (a !== t) a.finish();
                            if (t) { t.pause(); t.currentTime = 0; }
                            done({ paused: !!t, opacityAtStart: getComputedStyle(el, "::before").opacity });
                        });
                    });
                }), SELECT);
                await sleep(150);
                r.flash.lumaAtStart = await meanLuma(page, '[data-w="seat"]');
                await page.evaluate(() => { for (const a of document.querySelector('[data-w="seat"]').getAnimations({ subtree: true })) a.finish(); });
                await sleep(500);
                r.flash.lumaSettled = await meanLuma(page, '[data-w="seat"]');
                r.flash.opacitySettled = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="seat"]'), "::before").opacity);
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
