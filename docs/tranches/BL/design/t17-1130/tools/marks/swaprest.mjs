// swaprest.mjs <chromium|webkit> <base> <out.json> [shape]: the comp scene at rest, two ways.
//   held: the swap cell's path (hold, seek, land, release, rest), as fold-probe.mjs runs it;
//   free: no hold, each mark draws on its own.
// For each, every row's host at rest: its ink state, its decoration's computed colour, the
// private `--_mark-deco`, and its pixels before and after a forced repaint of the page
// (a 1 px outline set and cleared on the row). A row whose pixels move under the repaint
// was painted stale.
// One browser, a context per way, each closed in finally.
import { chromium, webkit } from "playwright";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { PNG } = require(join(dirname(require.resolve("playwright-core")), "lib/utilsBundle.js"));
const [engine, base, outFile, shape = "underline"] = process.argv.slice(2);
const ROWS = ["inline", "flex", "grid", "iblock", "mixed", "track", "link", "vw", "rtl", "nested", "big", "clear", "linkin"];
const diff = (a, b) => {
    let n = 0;
    for (let i = 0; i < Math.min(a.data.length, b.data.length); i += 4) {
        const d = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
        if (d > 48) n++;
    }
    return n;
};
const out = { engine, shape, ways: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    out.version = browser.version();
    for (const way of ["held", "free"]) {
        const context = await browser.newContext({ viewport: { width: 1000, height: 3000 }, deviceScaleFactor: 2 });
        try {
            const page = await context.newPage();
            await page.goto(`${base}/proto/challenge/index.html?scene=comp&shape=${shape}${way === "held" ? "&hold=1" : ""}`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 90_000 });
            await page.waitForTimeout(1500);
            const clips = {};
            for (const r of ROWS) clips[r] = await page.evaluate((row) => {
                const b = document.querySelector(`[data-row="${row}"]`).getBoundingClientRect();
                return { x: Math.max(0, Math.floor(b.left - 8)), y: Math.max(0, Math.floor(b.top - 8)), width: Math.ceil(Math.min(b.width, innerWidth - b.left) + 16), height: Math.ceil(b.height + 16) };
            }, r);
            const shot = async (r) => PNG.sync.read(await page.screenshot({ clip: clips[r] }));
            if (way === "held") {
                await page.evaluate(() => {
                    for (const host of document.querySelectorAll("[data-probe]")) {
                        const wins = host.querySelectorAll(".mark-line");
                        if (!wins.length) continue;
                        const anims = host.getAnimations({ subtree: true });
                        const dur = anims[0].effect.getComputedTiming().duration;
                        for (const a of anims) { a.pause(); a.currentTime = 0.5 * wins.length * dur; }
                    }
                });
                await page.waitForTimeout(150);
                await page.addStyleTag({ content: ".mark-line, .mark-slide { animation-name: none !important; }" });
                await page.waitForTimeout(150);
                await page.evaluate(() => { for (const s of document.querySelectorAll("style")) if (s.textContent.includes("animation-name: none !important")) s.remove(); document.getElementById("hold")?.remove(); });
            }
            await page.waitForFunction((rows) => rows.every((r) => (window.__drawn ?? []).includes(r)), ROWS, { timeout: 20_000 }).catch(() => {});
            await page.waitForTimeout(400);
            const res = {};
            for (const r of ROWS) {
                const state = await page.evaluate((row) => {
                    const host = document.querySelector(`[data-probe="${row}"]`);
                    if (!host) return null;
                    const cs = getComputedStyle(host);
                    return { ink: host.dataset.ink, lines: host.querySelectorAll(".mark-line").length, decoColor: cs.textDecorationColor, deco: cs.getPropertyValue("--_mark-deco").trim(), isolation: cs.isolation };
                }, r);
                const before = await shot(r);
                await page.evaluate((row) => { const el = document.querySelector(`[data-row="${row}"]`); el.style.outline = "1px solid transparent"; el.getBoundingClientRect(); }, r);
                await page.waitForTimeout(80);
                await page.evaluate((row) => { document.querySelector(`[data-row="${row}"]`).style.outline = ""; }, r);
                await page.waitForTimeout(80);
                const after = await shot(r);
                res[r] = { ...state, repaintMoves: diff(before, after) };
                if (res[r].repaintMoves || r === "inline") writeFileSync(outFile.replace(/\.json$/, `-${way}-${r}.png`), PNG.sync.write(before));
            }
            out.ways[way] = res;
            for (const [k, v] of Object.entries(res)) console.log(way, k.padEnd(8), JSON.stringify(v));
        } finally { await context.close(); }
    }
} finally { await browser.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
