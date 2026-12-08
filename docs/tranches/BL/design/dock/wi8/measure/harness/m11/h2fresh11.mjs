// h2fresh11.mjs <port> <engine> <out.json>: MEASURE-11 part H2, RU-208's cause read. On a build planted with
// `diag-fresh` (m11/plant11.py: the carrier writes each region track's `fresh` flag on the root as it reads its regions),
// w-outlet at 1440 with a fine pointer opened by a hover and folded by a press outside (p3-fold-outlet-fine's steps),
// and w-g7's route toggled while open (p3-region-fine's), the root's flags read on every frame with the dock's posture.
// One browser, a context per cell, closed in a finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [, , port, eng, out] = process.argv;
const engine = eng === "webkit" ? webkit : chromium;
const b = await engine.launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const res = [];
try {
    for (const cell of ["w-outlet", "w-g7"]) {
        const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}`);
            await page.waitForSelector(`[data-testid=${cell}]`);
            await page.waitForTimeout(800);
            await page.evaluate((sel) => {
                const root = document.querySelector(`[data-testid=${sel}]`);
                window.__f = [];
                const t0 = performance.now();
                let last = "";
                const tick = () => {
                    const v = `${root.getAttribute("data-h2-fresh")} | ${root.className.match(/\b(expanded|collapsed)\b/)?.[1]}${root.hasAttribute("data-morphing") ? " morphing" : ""}`;
                    if (v !== last) window.__f.push({ t: +(performance.now() - t0).toFixed(1), v });
                    last = v;
                    requestAnimationFrame(tick);
                };
                tick();
            }, cell);
            await page.mouse.move(8, 8);
            await page.hover(`[data-testid=${cell}]`);
            await page.waitForTimeout(1200);
            if (cell === "w-g7") {
                await page.mouse.move(8, 120);
                await page.evaluate(() => document.querySelector("[data-testid=w-g7-toggle-route]").click());
                await page.waitForTimeout(1200);
                await page.evaluate(() => document.querySelector("[data-testid=w-g7-toggle-route]").click());
                await page.waitForTimeout(1200);
            }
            await page.mouse.click(4, 4);
            await page.waitForTimeout(1500);
            res.push({ cell, frames: await page.evaluate(() => window.__f) });
        } finally {
            await ctx.close();
        }
    }
} finally {
    await b.close();
}
writeFileSync(out, JSON.stringify(res, null, 1));
for (const c of res) {
    console.log(`${eng} ${c.cell}`);
    for (const f of c.frames) console.log(`   ${f.t} ms  ${f.v}`);
}
