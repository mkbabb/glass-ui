// The page's own error events at load and on show/hide, read in the page.
// node ask2/rowatch.mjs <chromium|webkit> <base-url> <out.json>
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, base, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const result = { engine: engineName };
const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    for (const v of ["plain", "nested"]) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await context.newPage();
            await page.addInitScript(() => {
                window.__errors = [];
                window.addEventListener("error", (e) => window.__errors.push(`${Math.round(performance.now())}ms ${e.message}`));
            });
            await page.goto(`${base}?v=${v}`, { waitUntil: "networkidle" });
            await page.waitForTimeout(1200);
            const atLoad = await page.evaluate(() => window.__errors.slice());
            if (v === "nested") {
                for (const on of [true, false, true, false]) {
                    await page.evaluate((on) => window.__ask2.setSecond(on), on);
                    await page.waitForTimeout(900);
                }
            }
            result[v] = { atLoad, total: await page.evaluate(() => window.__errors.slice()) };
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result));
