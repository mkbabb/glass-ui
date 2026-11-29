// dbg/move2.mjs <port> — counts reads of the trigger's box after the close, with the
// reader's stack, to see whether the leaving menu still places against the live trigger.
import { chromium } from "playwright";
const [port] = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/?rl=1&s=menu&move=30`);
        await page.waitForFunction(() => window.__rlReady === true);
        const t = await page.locator('[data-testid="trigger"]').boundingBox();
        await page.touchscreen.tap(t.x + 20, t.y + 20);
        await page.waitForSelector('[data-slot="menu-content"][data-state="open"]');
        await page.waitForTimeout(800);
        await page.evaluate(() => {
            const trig = document.querySelector('[data-testid="trigger"]');
            const orig = Element.prototype.getBoundingClientRect;
            window.__reads = [];
            Element.prototype.getBoundingClientRect = function () {
                if (this === trig && window.__closed) window.__reads.push(new Error().stack.split("\n").slice(2, 6).join(" < "));
                return orig.call(this);
            };
            new MutationObserver(() => {
                const c = document.querySelector('[data-slot="menu-content"]');
                if (c?.getAttribute("data-state") === "closed") window.__closed = true;
            }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-state"] });
        });
        await page.keyboard.press("Escape");
        await page.waitForTimeout(400);
        const reads = await page.evaluate(() => window.__reads);
        console.log("reads after close:", reads.length);
        for (const r of [...new Set(reads)].slice(0, 6)) console.log(" ", r);
    } finally { await ctx.close(); }
} finally { await browser.close(); }
