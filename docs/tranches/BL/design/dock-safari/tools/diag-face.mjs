// diag-face.mjs <engine> <tree> [label]: the folded face's block position through an open,
// with motion and under Reduce Motion, on the tracker's placement at 390 (touch). Reads
// per frame the layers box, the summary pane, the folded face's content and the summary
// pane's computed opacity and position. One browser, a context per cell, closed in finally.
import { chromium, webkit } from "playwright";
import { routeTree } from "./serve.mjs";

const [engineName, tree, label = "t"] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const browser = await engine.launch({ headless: true });
try {
    for (const motion of ["no-preference", "reduce"]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: motion });
        try {
            const base = await routeTree(ctx, label, tree);
            const page = await ctx.newPage();
            await page.goto(`${base}/?place=tracker&collapse=closed`);
            await page.waitForSelector(".glass-dock");
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(500);
            await page.evaluate(() => {
                const out = (window.__F = []);
                const r = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.top * 100) / 100, Math.round(b.bottom * 100) / 100]; };
                const tick = () => {
                    const d = document.querySelector(".glass-dock");
                    const s = d.querySelector(".dock-layer--summary");
                    out.push({ morph: d.hasAttribute("data-morphing"), exp: d.classList.contains("expanded"), layers: r(d.querySelector(".dock-layers")), pane: r(s), face: r(s.firstElementChild), so: +getComputedStyle(s).opacity, pos: getComputedStyle(s).position });
                    if (out.length < 40) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            const b = await page.evaluate(() => { const r = document.querySelector(".glass-dock .dock-layer--summary").getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
            await page.waitForTimeout(50);
            await page.touchscreen.tap(b.x, b.y);
            await page.waitForTimeout(900);
            const frames = await page.evaluate(() => window.__F);
            console.log(`== ${engineName} ${label} ${motion}`);
            let prev = "";
            for (const [i, f] of frames.entries()) {
                const line = `morph ${f.morph} exp ${f.exp} layers ${f.layers} pane ${f.pane} face ${f.face} so ${f.so.toFixed(3)} ${f.pos}`;
                if (line !== prev) console.log(`  ${i}: ${line}`);
                prev = line;
            }
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
