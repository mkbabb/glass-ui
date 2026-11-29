// diag-ro.mjs: which resize observers deliver in the frame of a "ResizeObserver loop" error on
// atlas's phone route (the critic's sci-sheet cell), on one tree, in one engine.
//   node diag-ro.mjs <chromium|webkit> <port> <out.json>
// Every ResizeObserver the page makes is wrapped to log its deliveries (the observed elements'
// classes and sizes) and where it was made; the page's error events are logged beside them.
// One browser, one context, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, port, at: new Date().toISOString(), version: browser.version(), runs: [] };
try {
    for (let run = 0; run < 3; run++) {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
        try {
            await context.addInitScript(() => {
                const Native = window.ResizeObserver;
                const log = (window.__ro = []);
                let made = 0;
                const name = (el) => `${el.tagName.toLowerCase()}.${String(el.className || "").trim().split(/\s+/).slice(0, 2).join(".")}${el.dataset?.column ? `[${el.dataset.column}]` : ""}`;
                window.ResizeObserver = class extends Native {
                    constructor(callback) {
                        const id = ++made;
                        const where = (new Error().stack || "").split("\n").slice(2, 5).map((s) => s.trim().replace(/https?:\/\/[^/]+\//, "")).join(" | ");
                        super((entries, observer) => {
                            log.push({ id, t: +performance.now().toFixed(1), n: entries.length, els: [...new Set(entries.map((e) => name(e.target)))].slice(0, 4), sizes: entries.slice(0, 3).map((e) => `${Math.round(e.contentRect.width)}x${Math.round(e.contentRect.height)}`) });
                            return callback(entries, observer);
                        });
                        log.push({ id, made: where });
                    }
                };
                window.addEventListener("error", (e) => log.push({ error: e.message, t: +performance.now().toFixed(1) }));
            });
            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${port}/?am=sci-sheet`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
            const t0 = await page.evaluate(() => performance.now());
            await page.click("#opener");
            await page.waitForTimeout(1500);
            const log = await page.evaluate(() => window.__ro);
            const errors = log.filter((x) => x.error);
            // The deliveries within 40 ms before each error.
            const near = errors.map((e) => ({ error: e, before: log.filter((x) => x.t !== undefined && !x.error && x.t <= e.t && x.t > e.t - 40) }));
            result.runs.push({ t0, errors: errors.length, near, makers: log.filter((x) => x.made), deliveries: log.filter((x) => !x.made && !x.error).slice(0, 80) });
            console.log(`run ${run}: ${errors.length} error(s)`);
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
