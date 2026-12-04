// anchor-support.mjs <engine> [executablePath]: one headless browser, reads whether it supports
// CSS anchor positioning and the user agent, then closes it.
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const [engine, exe] = process.argv.slice(2);
const type = { chromium, firefox, webkit }[engine];
const browser = await type.launch({ headless: true, ...(exe ? { executablePath: exe } : {}) });
try {
    const context = await browser.newContext();
    try {
        const page = await context.newPage();
        await page.setContent("<div></div>");
        const read = await page.evaluate(() => ({
            ua: navigator.userAgent,
            anchorName: CSS.supports("anchor-name: --a"),
            positionAnchor: CSS.supports("position-anchor: --a"),
            anchorFn: CSS.supports("top: anchor(top)"),
        }));
        console.log("READ", engine, exe ?? "default", JSON.stringify(read));
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
