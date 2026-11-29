// crit4.mjs --base <url> --cure <url> --engine chromium|webkit --out <file.json> [--grounds ...]
// A plain seat gains the state (aria-pressed, data-active, .glass-capsule) in one task,
// with the pointer away ("away") or resting on the seat ("under", a click). No style read
// of the pseudo before the change. On the next frame every CSS transition on the seat is
// finished except the ::before opacity one, which is paused at its start; the seat is
// captured there and again once every transition is finished. Read: the opacity at the
// start, the seat's mean luma at both, the largest per-pixel luma difference between the
// two, and how many pixels differ by more than 8 levels. One browser; one context per
// ground and tree, closed in a finally.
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
const grab = async (page, box) => PNG.sync.read(await page.screenshot({ clip: box, animations: "allow" }));

async function cell(page, under) {
    const box = await page.locator('[data-w="seat"]').boundingBox();
    if (under) { await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await sleep(700); }
    const start = await page.evaluate((mutate) => new Promise((done) => {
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
    await sleep(120);
    const a = await grab(page, box);
    await page.evaluate(() => { for (const x of document.querySelector('[data-w="seat"]').getAnimations({ subtree: true })) x.finish(); });
    await sleep(400);
    const b = await grab(page, box);
    const settled = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="seat"]'), "::before").opacity);
    let sa = 0; let sb = 0; let max = 0; let over8 = 0;
    for (let i = 0; i < a.data.length; i += 4) {
        const la = luma(a.data, i); const lb = luma(b.data, i);
        sa += la; sb += lb; const d = la - lb; if (Math.abs(d) > Math.abs(max)) max = d; if (Math.abs(d) > 8) over8 += 1;
    }
    const n = a.data.length / 4;
    return { ...start, opacitySettled: settled, lumaAtStart: +(sa / n).toFixed(2), lumaSettled: +(sb / n).toFixed(2), maxPixelDelta: +max.toFixed(1), pixelsOver8: over8, pixels: n };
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
                for (const variant of ["away", "under"]) {
                    const page = await open(ctx, tree, m, g);
                    r[variant] = await cell(page, variant === "under");
                    await page.close();
                }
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
