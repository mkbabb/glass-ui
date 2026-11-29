// dbg-g4.mjs <port>: the detented body's padding and the rules that set it (debug read).
import { chromium } from "playwright";
const [port] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${port}/?ps=1&s=g4&n=12`);
    await page.waitForFunction(() => window.__psReady === true);
    await page.evaluate(() => document.querySelector('[data-testid="trigger"]').click());
    await sleep(1200);
    const out = await page.evaluate(() => {
        const b = document.querySelector('[data-testid="body"]');
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const c = getComputedStyle(b);
        const rules = [];
        for (const sh of document.styleSheets) {
            let list;
            try { list = sh.cssRules; } catch { continue; }
            const walk = (rs, layer) => {
                for (const r of rs) {
                    if (r.cssRules && !r.selectorText) walk(r.cssRules, (layer || "") + (r.name ? "/" + r.name : r.conditionText ? "@" + r.conditionText : ""));
                    else if (r.selectorText) {
                        try { if (b.matches(r.selectorText) && /padding|margin/.test(r.style.cssText)) rules.push([layer, r.selectorText.slice(0, 160), r.style.cssText.slice(0, 160)]); } catch {}
                    }
                }
            };
            walk(list, "");
        }
        return {
            pad: [c.paddingLeft, c.paddingRight, c.marginLeft, c.marginRight, c.overflowX],
            ring: getComputedStyle(document.documentElement).getPropertyValue("--focus-ring-width"),
            ringOnBody: c.getPropertyValue("--focus-ring-width"),
            platePad: getComputedStyle(plate).paddingLeft,
            bodyRect: b.getBoundingClientRect().left,
            rules,
        };
    });
    console.log(JSON.stringify(out, null, 1));
} finally {
    await browser.close();
}
