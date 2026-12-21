// node ask2/hairline.mjs <url>: the second row's top edge, as computed.
import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    try {
        const page = await context.newPage();
        await page.goto(process.argv[2], { waitUntil: "networkidle" });
        await page.evaluate(() => window.__ask2.setSecond(true));
        await page.waitForTimeout(800);
        console.log(JSON.stringify(await page.evaluate(() => {
            const el = document.querySelector(".two-row-dock__second-row");
            const cs = getComputedStyle(el);
            return { top: cs.borderTopWidth + " " + cs.borderTopStyle + " " + cs.borderTopColor, h: el.getBoundingClientRect().height };
        })));
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
