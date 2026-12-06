// open-still.mjs <engine> <origin> <out.png>: the loading Button's open mark on /display/buttons at 1440,
// device scale 2, light, 700 ms after the press. One browser, one context, both closed in finally.
import { chromium, webkit } from "playwright";
const [engine, origin, out] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
    try {
        await context.addInitScript(() => {
            const st = window.setTimeout.bind(window);
            window.setTimeout = (fn, ms, ...a) => (ms === 2400 ? ((window.__endWork = fn), 0) : st(fn, ms, ...a));
        });
        const page = await context.newPage();
        await page.goto(origin + "/display/buttons", { waitUntil: "load" });
        await page.waitForTimeout(1500);
        const btn = page.locator('[data-scenario="button-loading"]');
        await btn.scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await btn.click();
        await page.waitForTimeout(700);
        const box = await btn.boundingBox();
        await page.screenshot({ path: out, clip: { x: box.x - 16, y: box.y - 12, width: box.width + 64, height: box.height + 24 } });
        const geo = await page.evaluate(() => {
            const ring = document.querySelector('[data-scenario="button-loading"] .glass-dot-ring');
            const beads = [...ring.querySelectorAll(".glass-dot-ring-bead")].map((b) => { const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); return { w: +r.width.toFixed(2), scale: cs.scale, translate: cs.translate }; });
            return { ring: ring.getBoundingClientRect().width, beads };
        });
        console.log(JSON.stringify(geo));
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
