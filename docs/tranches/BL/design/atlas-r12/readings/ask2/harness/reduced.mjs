// With reduced motion on, the example's spring snaps: what the plate does then shows
// whether the dock itself tweens a change in its height.
// node ask2/reduced.mjs <chromium|webkit> <url> <out.json>
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engineName, url, out] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const result = { engine: engineName, reducedMotion: "reduce" };
const browser = await engine.launch({ headless: true });
try {
    result.version = browser.version();
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    try {
        const page = await context.newPage();
        await page.goto(url, { waitUntil: "networkidle" });
        await page.waitForSelector(".two-row-dock .dock-run [data-seat]");
        await page.waitForTimeout(800);
        result.frames = await page.evaluate(
            () =>
                new Promise((resolve) => {
                    const root = document.querySelector(".two-row-dock");
                    const plate = root.querySelector(":scope > .dock-plate");
                    const rows = [];
                    let t0 = 0;
                    const tick = (now) => {
                        if (!t0) {
                            t0 = now;
                            window.__ask2.setSecond(true);
                        }
                        rows.push({ ms: Math.round(now - t0), plateH: +plate.getBoundingClientRect().height.toFixed(2) });
                        if (now - t0 < 500) requestAnimationFrame(tick);
                        else resolve(rows);
                    };
                    requestAnimationFrame(tick);
                }),
        );
        const hs = result.frames.map((r) => r.plateH);
        let maxStep = 0;
        for (let i = 1; i < hs.length; i++) maxStep = Math.max(maxStep, Math.abs(hs[i] - hs[i - 1]));
        result.summary = { from: hs[0], to: hs[hs.length - 1], maxStepPx: +maxStep.toFixed(2), distinctHeights: [...new Set(hs)].length };
        result.frames = result.frames.slice(0, 8);
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result.summary));
