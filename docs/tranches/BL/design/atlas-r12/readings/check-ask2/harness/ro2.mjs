// The ResizeObserver notice on a first arrival, with and without a press on a seat first.
// One browser; a new context per cell, closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, base, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const result = { engine: engineName, cells: [] };
const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    for (const [i, pre] of ["none", "press", "late", "press", "late", "none", "late", "none"].entries()) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await context.newPage();
            await page.addInitScript(() => {
                window.__errors = [];
                window.addEventListener("error", (e) => window.__errors.push(Math.round(performance.now())));
            });
            await page.goto(`${base}/${pre === "script" ? "?fix=focusin" : (process.argv[5] ?? "")}`, { waitUntil: "networkidle" });
            await page.waitForSelector('[data-seat="Menu"]');
            await page.waitForTimeout(700);
            const atLoad = await page.evaluate(() => window.__errors.length);
            if (pre === "press") await page.click('[data-seat="Find"]');
            if (pre === "script") await page.evaluate(() => document.querySelector('[data-seat="Menu"]').focus());
            await page.waitForTimeout(pre === "late" ? 2500 : 200);
            const t = await page.evaluate(() => { window.__check.setSecond(true); return Math.round(performance.now()); });
            await page.waitForTimeout(800);
            const arrival = await page.evaluate(() => window.__errors.length) - atLoad;
            result.cells.push(`${i}:${pre} load=${atLoad} arrival=${arrival}`);
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(result.version, result.cells.join(" | "));
