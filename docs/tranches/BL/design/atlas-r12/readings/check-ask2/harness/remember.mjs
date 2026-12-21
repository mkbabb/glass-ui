// The two atlas-side options, read through the drawer's own flow: focus a seat by script,
// focus moves into the drawer, the Filters face changes, then Shift+Tab from the page.
// One browser; a new context per cell, closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, base, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const result = { engine: engineName, cells: {} };
const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    for (const fix of ["focusin", "remember"]) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const page = await context.newPage();
            await page.goto(`${base}/?fix=${fix}`, { waitUntil: "networkidle" });
            await page.waitForSelector('[data-seat="Menu"]');
            await page.waitForTimeout(700);
            const stops = () => page.evaluate(() =>
                [...document.querySelectorAll(".two-row-dock [data-glass-dock-seat]")]
                    .map((el) => `${el.getAttribute("data-seat")}:${el.tabIndex}`).join(" "));
            const focus = (s) => page.evaluate((s) => document.querySelector(`[data-seat="${s}"]`).focus(), s);
            const active = () => page.evaluate(() => document.activeElement?.getAttribute("data-seat") ?? document.activeElement?.tagName);
            const r = {};
            await focus("drawer-first");
            await focus("Menu");
            await focus("drawer-first");
            await page.evaluate(() => window.__check.setCount(2));
            await page.waitForTimeout(150);
            r.stopsAfterFaceChange = await stops();
            await focus("toggle");
            await page.keyboard.press("Shift+Tab");
            r.shiftTabFromPage = await active();
            await focus("drawer-first");
            await page.evaluate(() => window.__check.setActive("Statewide"));
            await page.waitForTimeout(150);
            r.stopsAfterViewChange = await stops();
            await focus("Find");
            await focus("drawer-first");
            await page.evaluate(() => window.__check.setHasFilters(false));
            await page.waitForTimeout(150);
            r.stopsAfterSeatLeft = await stops();
            result.cells[fix] = r;
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(result.version, JSON.stringify(result.cells, null, 1));
