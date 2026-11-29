// forced.mjs --base <url> --cure <url> --out <file.json>  (Chromium; one browser, a context per cell)
//   forced   forced colours active, light and dark, plain ground: the three held Buttons
//            with and without aria-pressed. Their ::before display, image and opacity, and
//            the device pixels that move by more than 4 levels when the state turns on.
//   atlasOn  a copy of the held secondary Button wearing atlas's on fill as its own style
//            (ReadoutDrill.vue's `.readout-drill__verb--on`, an unlayered background
//            shorthand): the whole face at rest and hovered, light and dark, plain ground.
import { chromium } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = { base: flag("--base"), cure: flag("--cure") };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
const HOLD = ["btn-toggle", "btn-toggle-icon", "btn-toggle-primary"];
const shot = async (page, w) => {
    const b = await page.locator(`[data-w="${w}"]`).first().boundingBox();
    return { b, img: PNG.sync.read(await page.screenshot({ clip: b, animations: "allow" })) };
};
const mean = (img) => { let s = 0; for (let i = 0; i < img.data.length; i += 4) s += luma(img.data, i); return s / (img.data.length / 4); };
async function open(browser, tree, m, opts) {
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m, ...opts });
    const page = await ctx.newPage();
    await page.goto(`${urls[tree]}/?sp=3&m=${m}&g=plain`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true, null, { timeout: 30000 });
    await page.mouse.move(2, 2); await sleep(900);
    return { ctx, page };
}
const browser = await chromium.launch({ headless: true });
const out = { version: browser.version(), forced: {}, atlasOn: {} };
try {
    for (const tree of ["base", "cure"]) for (const m of ["light", "dark"]) {
        const { ctx, page } = await open(browser, tree, m, { forcedColors: "active" });
        try {
            const off = {}; for (const w of HOLD) off[w] = await shot(page, w);
            await page.evaluate(() => window.__spBtn(true)); await sleep(900);
            const r = {};
            for (const w of HOLD) {
                const on = await shot(page, w);
                let over4 = 0; for (let i = 0; i < on.img.data.length; i += 4) if (Math.abs(luma(on.img.data, i) - luma(off[w].img.data, i)) > 4) over4++;
                const cs = await page.evaluate((w) => { const c = getComputedStyle(document.querySelector(`[data-w="${w}"]`), "::before"); return { display: c.display, content: c.content, opacity: c.opacity, image: c.backgroundImage.slice(0, 40) }; }, w);
                r[w] = { ...cs, pixelsOver4: over4, forced: await page.evaluate(() => matchMedia("(forced-colors: active)").matches) };
            }
            out.forced[`${tree}:${m}`] = r;
        } finally { await ctx.close(); }
    }
    for (const tree of ["base", "cure"]) for (const m of ["light", "dark"]) {
        const { ctx, page } = await open(browser, tree, m, {});
        try {
            await page.evaluate(() => {
                const el = document.querySelector('[data-w="btn-toggle"]').cloneNode(true);
                el.dataset.w = "x-atlas-on"; el.setAttribute("aria-pressed", "true");
                el.style.cssText = "color: var(--foreground); background: color-mix(in oklab, var(--accent, var(--focus-ring-color)) 16%, transparent)";
                document.querySelector(".sp-page").appendChild(el);
            });
            await sleep(700);
            const rest = await shot(page, "x-atlas-on");
            const lightRest = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="x-atlas-on"]'), "::before").opacity);
            const b = rest.b; await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(800);
            const hov = await shot(page, "x-atlas-on");
            const lightHov = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="x-atlas-on"]'), "::before").opacity);
            const bg = await page.evaluate(() => getComputedStyle(document.querySelector('[data-w="x-atlas-on"]')).backgroundColor);
            out.atlasOn[`${tree}:${m}`] = { rest: +mean(rest.img).toFixed(2), hovered: +mean(hov.img).toFixed(2), step: +(mean(hov.img) - mean(rest.img)).toFixed(2), lightRest, lightHov, bgHovered: bg };
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
    writeFileSync(flag("--out"), JSON.stringify(out, null, 1));
}
