// flip.mjs --dist <dir> --label <name> [--engine chromium|webkit]
// The critic's round-2 flip probe. One headless browser, a context per page, closed in
// `finally`. The solid strip's box is narrowed until the strip overflows (a search), then
// swept one px a frame from 30 px wide of the flip to 30 px narrow and back. Each frame
// reads whether the strip overflows, the port's mask, and its two ramps' computed widths,
// so a feather that appears or leaves in one frame shows as a step.
// Writes critique-r2/readings/flip-<label>-<engine>.json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const DIST = resolve(arg("dist"));
const LABEL = arg("label", "x");
const ENGINE = arg("engine", "chromium");
const OUT = resolve(HERE, `../readings/flip-${LABEL}-${ENGINE}.json`);
const server = await serve(DIST);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[ENGINE].launch({ headless: true });
const out = { label: LABEL, engine: ENGINE, version: browser.version(), cells: [] };
try {
    for (const dir of ["ltr", "rtl"]) {
        for (const motion of ["no-preference", "reduce"]) {
            const ctx = await browser.newContext({ viewport: { width: 1500, height: 500 }, deviceScaleFactor: 1, reducedMotion: motion });
            try {
                const page = await ctx.newPage();
                await page.goto(`${base}/?c=crit2&which=flip-${dir}`);
                await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
                const over = async (w) => {
                    await page.evaluate((x) => window.__crit.width(x), w);
                    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
                    return page.evaluate(() => window.__crit.read().overflow);
                };
                let lo = 300, hi = 1400;
                while (hi - lo > 1) { const mid = Math.round((lo + hi) / 2); if (await over(mid)) lo = mid; else hi = mid; }
                const flipAt = hi; // the narrowest width that fits
                await over(flipAt + 30);
                await page.waitForTimeout(300);
                const inLog = await page.evaluate(([a, b]) => window.__crit.sweep(a, b), [flipAt + 30, flipAt - 30]);
                await page.waitForTimeout(400);
                const outLog = await page.evaluate(([a, b]) => window.__crit.sweep(a, b), [flipAt - 30, flipAt + 30]);
                const fi = inLog.findIndex((r) => r.overflow);
                const fo = outLog.findIndex((r) => !r.overflow);
                const fmt = (r) => `${r.px} ${r.overflow ? "O" : "-"}${r.mask ? "M" : "-"} start=${r.fadeStart.trim()} end=${r.fadeEnd.trim()}`;
                const cell = { dir, motion, flipAt, into: inLog.slice(Math.max(0, fi - 1), fi + 10).map(fmt), outOf: outLog.slice(Math.max(0, fo - 5), fo + 2).map(fmt) };
                out.cells.push(cell);
                console.log(`${ENGINE} ${dir} ${motion} fits from ${flipAt}px\n  into: ${cell.into.join(" | ")}\n  out:  ${cell.outOf.join(" | ")}`);
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
    server.close();
    writeFileSync(OUT, JSON.stringify(out, null, 1));
    console.log("wrote", OUT);
}
