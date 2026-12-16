// look.mjs <label> <port> <outdir>
// Round 3 critic: the look the owner has not seen, before and after. The selected pill on
// the page and in a Card, and the destructive Buttons (primary, secondary, quiet) in a Card,
// light and dark, fine 1280, device scale 2, as PNG crops. Chromium, one browser for the run,
// a new context per scheme, each closed in finally.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [label, port, outdir] = process.argv.slice(2);
mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
    for (const theme of ["light", "dark"]) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: theme });
        try {
            const page = await ctx.newPage();
            const q = new URLSearchParams({ page: "main" });
            if (theme === "dark") q.set("theme", "dark");
            await page.goto(`http://127.0.0.1:${port}/tests-visual/crit/c2-harness.html?${q}`, { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(1500);
            const crop = async (sel, name, pad) => {
                const b = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollIntoView({ block: "center" }); const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
                if (!b) { console.log(`missing ${sel}`); return; }
                await page.waitForTimeout(200);
                await page.screenshot({ path: `${outdir}/${name}.${theme}.${label}.png`, clip: { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: b.w + 2 * pad, height: b.h + 2 * pad }, animations: "disabled", caret: "hide" });
                console.log(`shot ${name} ${theme} ${label}`);
            };
            await crop("[data-probe=pill-page] .segmented-tabs", "pill-page", 12);
            await crop("[data-probe=pill-card] .segmented-tabs", "pill-card", 12);
            const row = await page.evaluate(() => { const a = document.querySelector("[data-probe=card-btn-primary]"); const c = document.querySelector("[data-probe=card-btn-quiet]"); if (!a || !c) return null; a.scrollIntoView({ block: "center" }); const r1 = a.getBoundingClientRect(), r2 = c.getBoundingClientRect(); const x = Math.min(r1.x, r2.x), y = Math.min(r1.y, r2.y); return { x, y, w: Math.max(r1.right, r2.right) - x, h: Math.max(r1.bottom, r2.bottom) - y }; });
            if (row) { await page.waitForTimeout(200); await page.screenshot({ path: `${outdir}/buttons-card.${theme}.${label}.png`, clip: { x: row.x - 12, y: row.y - 12, width: row.w + 24, height: row.h + 24 }, animations: "disabled", caret: "hide" }); console.log(`shot buttons-card ${theme} ${label}`); }
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
