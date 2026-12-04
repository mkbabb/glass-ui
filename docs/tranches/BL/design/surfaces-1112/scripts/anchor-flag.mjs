// anchor-flag.mjs <blink feature>: one headless Chromium with the feature turned off; reads
// whether CSS anchor positioning still parses, then closes it.
import { chromium } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const feature = process.argv[2];
const browser = await chromium.launch({ headless: true, args: [`--disable-blink-features=${feature}`] });
try {
    const context = await browser.newContext();
    try {
        const page = await context.newPage();
        await page.setContent("<div></div>");
        console.log("READ", feature, JSON.stringify(await page.evaluate(() => ({ anchorName: CSS.supports("anchor-name: --a"), anchorFn: CSS.supports("top: anchor(top)"), ua: navigator.userAgent }))));
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
