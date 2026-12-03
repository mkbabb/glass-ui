// One-off: the palette open in light on one build; its plate, the scrim, and a clip of the
// plate's top into record/r2/palette-<label>-<engine>.png.
import { chromium, webkit } from "playwright";
const [engine, port, label, outDir] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    const ctx = await browser.newContext({ colorScheme: "light", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/${label}/?pt=1&s=palette-ring`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
        await page.locator('[data-k="before"]').focus();
        await page.keyboard.press("Enter");
        await new Promise((r) => setTimeout(r, 1200));
        const info = await page.evaluate(() => {
            const plate = document.querySelector(".command-dialog__content");
            const cs = getComputedStyle(plate);
            const overlay = [...document.querySelectorAll('[data-slot*="overlay"], [data-dialog-overlay], .dialog__overlay')].map((o) => ({ slot: o.dataset.slot, cls: o.className, bg: getComputedStyle(o).backgroundColor, filter: getComputedStyle(o).backdropFilter, opacity: getComputedStyle(o).opacity }));
            const r = plate.getBoundingClientRect();
            return { cls: plate.className, bg: cs.backgroundColor, bgImage: cs.backgroundImage.slice(0, 200), filter: cs.backdropFilter, opacity: cs.opacity, surface: plate.dataset.surface, rect: [r.x, r.y, r.width, r.height], overlay, body: getComputedStyle(document.body).backgroundColor };
        });
        console.log(JSON.stringify(info, null, 1));
        const [x, y, w] = info.rect;
        await page.screenshot({ path: `${outDir}/palette-${label}-${engine}.png`, clip: { x: x - 20, y: y - 20, width: w + 40, height: 120 } });
    } finally { await ctx.close(); }
} finally { await browser.close(); }
