// How many ResizeObservers the example makes for the second row over one arrival and one
// leave (its `:ref="observe"` is a function ref). One browser; one context, closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, base, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const result = { engine: engineName };
const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    try {
        const page = await context.newPage();
        await page.addInitScript(() => {
            const Native = window.ResizeObserver;
            window.__ro = { rowObservers: 0, rowDisconnects: 0 };
            window.ResizeObserver = class extends Native {
                observe(el, opts) {
                    if (el?.classList?.contains("two-row-dock__second-row")) {
                        window.__ro.rowObservers++;
                        this.__row = true;
                    }
                    return super.observe(el, opts);
                }
                disconnect() {
                    if (this.__row) window.__ro.rowDisconnects++;
                    return super.disconnect();
                }
            };
        });
        await page.goto(`${base}/${process.argv[5] ?? ""}`, { waitUntil: "networkidle" });
        await page.waitForSelector('[data-seat="Menu"]');
        await page.waitForTimeout(700);
        const frames = () => page.evaluate(() => new Promise((resolve) => {
            let n = 0; const t0 = performance.now();
            const tick = (now) => { n++; if (now - t0 < 900) requestAnimationFrame(tick); else resolve(n); };
            requestAnimationFrame(tick);
        }));
        await page.evaluate(() => window.__check.setSecond(true));
        result.arrivalFrames = await frames();
        result.afterArrival = await page.evaluate(() => ({ ...window.__ro }));
        await page.evaluate(() => window.__check.setSecond(false));
        result.leaveFrames = await frames();
        result.afterLeave = await page.evaluate(() => ({ ...window.__ro }));
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result));
