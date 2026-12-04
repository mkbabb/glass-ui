// phase.mjs <engine> <port> <out.json> <labels> [runs]: where the detented sheet's box stands on
// each frame of its open, by the ms since the open was set, on r2/app's s=rev sheet at 430 x 932
// (a modal bottom sheet, detents 0.3, 0.6 and 0.9, at 0.6): a first open on a fresh page, then a
// close and a reopen on the same page. Reads how far each build's rise runs behind the others.
// One browser per run; a context per cell, closed in a finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, labelsArg, runsArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const runs = Number(runsArg || 3);
const base = `http://127.0.0.1:${port}`;
const results = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await pw[engine].launch({ headless: true });
try {
    for (let run = 1; run <= runs; run += 1)
        for (const label of labels) {
            const touch = engine === "chromium";
            const context = await browser.newContext({ viewport: { width: 430, height: 932 }, hasTouch: touch, isMobile: touch });
            try {
                const page = await context.newPage();
                await page.goto(`${base}/${label}/?c=1&s=rev`);
                await page.waitForFunction(() => window.__cReady === true, null, { timeout: 15000 });
                await sleep(300);
                const first = await page.evaluate(() => window.__c.film([[0, true]], 500));
                await sleep(800);
                await page.evaluate(() => window.__c.film([[0, false]], 700));
                await sleep(300);
                const again = await page.evaluate(() => window.__c.film([[0, true]], 500));
                const rest = first[first.length - 1].top;
                const row = (frames) => frames.filter((f) => f.top !== null).map((f) => [f.t, Math.round(f.top - rest)]);
                results.push({ label, run, rest, first: row(first), again: row(again) });
                const at = (r, ms) => {
                    const f = r.find(([t]) => t >= ms);
                    return f ? `${f[1]}@${f[0]}` : "-";
                };
                console.log(`${label} #${run}: first ${[40, 80, 120, 160, 200, 250].map((ms) => at(row(first), ms)).join(" ")}; again ${[40, 80, 120, 160, 200, 250].map((ms) => at(row(again), ms)).join(" ")}`);
            } finally {
                await context.close();
            }
        }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify({ engine, results }, null, 1));
}
