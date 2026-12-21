// Which step raises the page error: load, then show the second row, then hide it.
// node ask2/errwatch.mjs <chromium|webkit> <url> <out.json> [nested|flat]
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, url, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const log = [];
const browser = await engine.launch({ headless: true });
try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    try {
        const page = await context.newPage();
        let step = "load";
        page.on("pageerror", (e) => log.push({ step, error: String(e) }));
        await page.goto(url, { waitUntil: "networkidle" });
        await page.waitForTimeout(1200);
        const toggles = url.includes("v=plain") || url.includes("v=folded")
            ? []
            : [["show", true], ["hide", false], ["show2", true], ["hide2", false]];
        for (const [name, act] of toggles) {
            step = name;
            await page.evaluate((on) => window.__ask2.setSecond(on), act);
            await page.waitForTimeout(900);
        }
        step = "end";
        log.push({ step: "done" });
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(log, null, 2));
console.log(JSON.stringify(log));
