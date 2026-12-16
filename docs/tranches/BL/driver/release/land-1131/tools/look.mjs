// look.mjs <label> <port> <outdir>
// The owner's crops (the WCAG ruling's N1), one state of the page a run: light and dark, at
// 1440 (a mouse) and 390 (touch), device scale 2.
// - pill: the selected SegmentedTabs pill beside a focused one: a SegmentedTabs whose focus
//   moves without choosing (its options carry aria-pressed, the pill's toggle semantics),
//   focused on the chosen option and moved one on by the arrow key.
// - buttons-<ground>-<state>: the destructive Buttons (primary, secondary, quiet) on the page
//   and in a Card, at rest, with the primary hovered (1440 only: a touch pointer draws no
//   hover) and with the primary held down. Held down is read under Reduce Motion, where a
//   press is a fill step and the words step with it; with motion a press is the squish.
// Chromium, one browser for the run, a new context per scheme and width, each closed in
// finally.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [label, port, outdir] = process.argv.slice(2);
mkdirSync(outdir, { recursive: true });
const WIDTHS = { "1440": { viewport: { width: 1440, height: 900 } }, "390": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
const browser = await chromium.launch({ headless: true });
try {
    for (const theme of ["light", "dark"]) for (const [w, ptr] of Object.entries(WIDTHS)) {
        const ctx = await browser.newContext({ ...ptr, deviceScaleFactor: 2, colorScheme: theme, reducedMotion: "reduce" });
        try {
            const page = await ctx.newPage();
            const q = new URLSearchParams({ page: "main" });
            if (theme === "dark") q.set("theme", "dark");
            await page.goto(`http://127.0.0.1:${port}/tests-visual/h/h.html?${q}`, { waitUntil: "load", timeout: 20000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(1200);
            await page.mouse.move(4, 4); await page.mouse.down(); await page.mouse.up();
            const rect = (sel) => page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollIntoView({ block: "center" }); const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
            const save = async (name, b, pad) => {
                await page.screenshot({ path: `${outdir}/${name}.${theme}.${w}.${label}.png`, clip: { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: b.w + 2 * pad, height: b.h + 2 * pad }, animations: "disabled", caret: "hide" });
                console.log(`shot ${name} ${theme} ${w} ${label}`);
            };
            // The pill: focus the chosen tab by keyboard, then move focus one tab on.
            await rect("[data-probe=pill-focus] .segmented-tabs");
            await page.focus("[data-probe=pill-focus] :is([aria-pressed=true], [aria-selected=true])");
            await page.keyboard.press("ArrowRight");
            await page.waitForTimeout(400);
            const pb = await rect("[data-probe=pill-focus] .segmented-tabs");
            const state = await page.evaluate(() => { const a = document.activeElement; return { focused: a?.textContent?.trim(), visible: a?.matches(":focus-visible"), chosen: document.querySelector("[data-probe=pill-focus] :is([aria-pressed=true], [aria-selected=true])")?.textContent?.trim() }; });
            console.log(`pill ${theme} ${w}: chosen ${state.chosen}, focused ${state.focused}, focus-visible ${state.visible}`);
            if (pb) await save("pill", pb, 12);
            await page.evaluate(() => document.activeElement?.blur?.());
            for (const ground of ["page", "card"]) {
                const row = await rect(`[data-probe=${ground}-row]`);
                if (!row) continue;
                const b = await rect(`[data-probe=${ground}-row]`);
                await page.waitForTimeout(200);
                await save(`buttons-${ground}-rest`, b, 12);
                const p = await rect(`[data-probe=${ground}-btn-primary]`);
                if (w === "1440") {
                    await page.mouse.move(p.x + p.w / 2, p.y + p.h / 2);
                    await page.waitForTimeout(500);
                    await save(`buttons-${ground}-hover`, b, 12);
                    await page.mouse.move(2, 2);
                    await page.waitForTimeout(300);
                }
                await page.mouse.move(p.x + p.w / 2, p.y + p.h / 2);
                await page.mouse.down();
                await page.waitForTimeout(500);
                const active = await page.evaluate((sel) => document.querySelector(sel)?.matches(":active"), `[data-probe=${ground}-btn-primary]`);
                console.log(`press ${ground} ${theme} ${w}: active ${active}`);
                await save(`buttons-${ground}-press`, b, 12);
                await page.mouse.move(2, 2);
                await page.mouse.up();
                await page.evaluate(() => document.activeElement?.blur?.());
                await page.waitForTimeout(300);
            }
        } finally {
            await ctx.close().catch(() => {});
        }
    }
} finally {
    await browser.close();
}
