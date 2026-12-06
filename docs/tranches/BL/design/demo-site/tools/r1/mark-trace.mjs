// mark-trace.mjs <engine> <origin> <out.json>: the loading Button's mark, per frame: its
// classes, inline size, end margin and transition list, through the enter and the leave.
// MARK_CSS, when set, is a style sheet added to the page first (an unlayered variant).
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";
const [engine, origin, out] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch();
let rows;
try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
        const page = await context.newPage();
        await page.goto(origin + "/display/buttons", { waitUntil: "load" });
        await page.waitForTimeout(1200);
        const b = page.locator('[data-scenario="button-loading"]');
        await b.scrollIntoViewIfNeeded();
        if (process.env.MARK_CSS) await page.addStyleTag({ content: process.env.MARK_CSS });
        const sample = page.evaluate(() => new Promise((done) => {
            const btn = document.querySelector('[data-scenario="button-loading"]');
            const out = []; const t0 = performance.now();
            const tick = () => {
                const m = btn.querySelector(".button-mark");
                const s = m && getComputedStyle(m);
                out.push([Math.round(performance.now() - t0), +btn.getBoundingClientRect().width.toFixed(2), m ? m.className.replace("glass-dot-ring ", "") : "-", s ? s.inlineSize : "-", s ? s.marginInlineEnd : "-", s ? s.opacity : "-", m ? getComputedStyle(m.querySelector(".glass-dot-ring") || m).getPropertyValue("--dot-ring-extent").trim() : "-", s ? s.transitionProperty + " / " + s.transitionDuration + " / " + s.transitionTimingFunction.slice(0, 40) : "-"]);
                if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else done(out);
            };
            requestAnimationFrame(tick);
        }));
        await b.click();
        rows = await sample;
    } finally { await context.close(); }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(rows));
let last = null;
for (const r of rows) { const key = r.slice(1).join("|"); if (key !== last) console.log(r.join("  ")); last = key; }
