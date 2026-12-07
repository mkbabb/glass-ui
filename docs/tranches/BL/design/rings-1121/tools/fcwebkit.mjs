// fcwebkit.mjs: does Playwright WebKit emulate forced colours? (matchMedia and a forced paint)
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const browser = await pw.webkit.launch({ headless: true });
try {
    const ctx = await browser.newContext({ forcedColors: "active" });
    try {
        const page = await ctx.newPage();
        await page.setContent(`<button id=b style="background:#f0c;color:#0f0">x</button>`);
        const r = await page.evaluate(() => ({ mq: matchMedia("(forced-colors: active)").matches, bg: getComputedStyle(document.getElementById("b")).backgroundColor }));
        console.log("webkit", browser.version(), JSON.stringify(r));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
