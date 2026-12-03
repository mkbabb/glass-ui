// ind-trace.mjs <port> <label>: logs every inline-style write on the plain strip's
// indicator from the document's start, with the computed width and transition at the
// write, for row 47's first placement. One browser, one context, closed in finally.
import { chromium } from "playwright";
const [port, label] = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const page = await ctx.newPage();
        await page.addInitScript(() => {
            window.__log = [];
            const t0 = performance.now();
            const seen = new WeakSet();
            const hook = () => {
                const el = document.querySelector('[data-k="plain"] .segmented-indicator');
                if (el && !seen.has(el)) {
                    seen.add(el);
                    window.__log.push({ t: Math.round(performance.now() - t0), ev: "found", style: el.getAttribute("style") });
                    new MutationObserver((recs) => {
                        const cs = getComputedStyle(el);
                        for (const r of recs) window.__log.push({ t: Math.round(performance.now() - t0), ev: "record", old: r.oldValue });
                        window.__log.push({ t: Math.round(performance.now() - t0), ev: "now", style: el.getAttribute("style"), w: cs.width, tr: cs.transitionProperty, anims: el.getAnimations().length });
                    }).observe(el, { attributes: true, attributeFilter: ["style"], attributeOldValue: true });
                }
                if (performance.now() - t0 < 2000) requestAnimationFrame(hook);
            };
            document.addEventListener("DOMContentLoaded", () => new MutationObserver(hook).observe(document.body, { childList: true, subtree: true }));
            requestAnimationFrame(hook);
        });
        await page.goto(`http://127.0.0.1:${port}/${label}/?pt=1&s=indicator`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
        await new Promise((r) => setTimeout(r, 800));
        console.log(JSON.stringify(await page.evaluate(() => ({ log: window.__log.slice(0, 8), dbg: window.__dbg })), null, 0));
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
