// f2.mjs <engine> <origin> <out.json>: a .scroll-chrome box mounted on the built demo at
// --chrome-collapse-t 0, 0.25, 0.5 and 1, its computed box-shadow, light and dark, with motion
// and under Reduce Motion. One browser, a context per cell, both closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";
const [engine, origin, out] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch();
const res = {};
try {
    for (const scheme of ["light", "dark"]) for (const reduce of [false, true]) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: reduce ? "reduce" : "no-preference" });
        try {
            const page = await context.newPage();
            await page.goto(origin + "/display/buttons", { waitUntil: "load" });
            await page.waitForTimeout(800);
            const r = await page.evaluate(() => {
                const out = {};
                for (const t of [0, 0.25, 0.5, 1]) {
                    const d = document.createElement("div");
                    d.className = "scroll-chrome";
                    d.style.cssText = `--chrome-collapse-t:${t};position:fixed;top:10px;left:10px;width:200px;height:40px`;
                    document.body.append(d);
                    out[t] = getComputedStyle(d).boxShadow;
                    d.remove();
                }
                return out;
            });
            res[`${scheme}${reduce ? "-reduced" : ""}`] = r;
            console.log(engine, scheme, reduce ? "reduced" : "motion", JSON.stringify(r));
        } finally { await context.close(); }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res));
