// dbg-layers.mjs <port>: the stylesheets the phone page loads, in order, with the first
// layer names each one states (debug read).
import { chromium } from "playwright";
const [port] = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
try {
    const page = await (await browser.newContext()).newPage();
    await page.goto(`http://127.0.0.1:${port}/?ps=1&s=g4&n=12`);
    await page.waitForFunction(() => window.__psReady === true);
    console.log(JSON.stringify(await page.evaluate(() => [...document.styleSheets].map((sh) => {
        const names = [];
        try {
            for (const r of sh.cssRules) {
                if (r.constructor.name === "CSSLayerStatementRule") names.push("stmt:" + r.nameList.join(","));
                else if (r.constructor.name === "CSSLayerBlockRule") names.push(r.name);
                if (names.length >= 4) break;
            }
        } catch (e) { names.push("x"); }
        return [(sh.href || "inline").replace(/.*assets\//, ""), sh.cssRules.length, names.join(" ")];
    })), null, 0));
} finally {
    await browser.close();
}
