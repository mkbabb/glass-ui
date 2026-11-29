// dbg-dialog.mjs <port>: where the Dialog plate and the Sheet's padding land (debug read).
import { chromium } from "playwright";
const [port] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    for (const s of ["dialog", "command", "g4", "select"]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/?ps=1&s=${s}&n=2`);
        await page.waitForFunction(() => window.__psReady === true);
        await page.evaluate(() => document.querySelector('[data-testid="trigger"]').click());
        await sleep(1200);
        console.log(s, JSON.stringify(await page.evaluate(() => {
            const el = document.querySelector('[data-slot="dialog-content"], [data-slot="sheet-content"], [data-slot="select-content"]') || document.body;
            const r = el.getBoundingClientRect();
            const c = getComputedStyle(el);
            const b = document.querySelector('[data-testid="body"]');
            const o = document.querySelector('[data-slot="overlay-outside"]');
            const or = o ? o.getBoundingClientRect() : null;
            return { box: [r.left, r.top, r.width, r.height].map(Math.round), position: c.position, translate: c.translate, padding: c.paddingLeft, bodyPad: b ? getComputedStyle(b).paddingLeft : null, outside: or ? [or.left, or.top, or.width, or.height].map(Math.round) : null, layers: [...document.styleSheets].map((x) => { try { const f = x.cssRules[0]; return f && f.constructor.name === "CSSLayerStatementRule" ? f.nameList.join(",") : null; } catch { return null; } }).filter(Boolean) };
        })));
        await ctx.close();
    }
} finally {
    await browser.close();
}
