// debug.mjs <port> <query> <js>: open the harness once in Chromium and print the value of an expression.
import { chromium } from "playwright";
const [port, query, js] = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    try {
        const page = await ctx.newPage();
        page.on("console", (m) => console.log("console:", m.type(), m.text().slice(0, 200)));
        page.on("pageerror", (e) => console.log("pageerror:", String(e).slice(0, 300)));
        await page.goto(`http://127.0.0.1:${port}/tests-visual/wcag/wcag-harness.html?${query}`, { waitUntil: "load" });
        await page.waitForTimeout(1200);
        console.log(JSON.stringify(await page.evaluate(js), null, 1));
    } finally { await ctx.close(); }
} finally { await browser.close(); }
