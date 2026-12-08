// swapexp.mjs <chromium|webkit> <base> <out.json> [shape]: the comp scene's swap cell,
// landed as built, landed under each variant below (one at a time), and rest. Each landed
// form against rest, in pixels over a channel delta of 48 (the gate's count).
// One browser, one context, both closed in finally.
import { chromium, webkit } from "playwright";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { PNG } = require(join(dirname(require.resolve("playwright-core")), "lib/utilsBundle.js"));
const [engine, base, outFile, shape = "underline"] = process.argv.slice(2);
const ROWS = ["inline", "flex", "grid", "iblock", "mixed", "track", "link", "vw", "rtl", "nested", "big", "clear", "linkin"];
const diff = (a, b) => {
    let n = 0, max = 0;
    for (let i = 0; i < Math.min(a.data.length, b.data.length); i += 4) {
        const d = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
        if (d > max) max = d;
        if (d > 48) n++;
    }
    return { pixels: n, maxChannelDelta: max };
};
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    const context = await browser.newContext({ viewport: { width: 1000, height: 3000 }, deviceScaleFactor: 2 });
    try {
        const page = await context.newPage();
        await page.goto(`${base}/proto/challenge/index.html?scene=comp&shape=${shape}&hold=1`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 90_000 });
        await page.waitForTimeout(1500);
        const clips = {};
        for (const r of ROWS) clips[r] = await page.evaluate((row) => {
            const b = document.querySelector(`[data-row="${row}"]`).getBoundingClientRect();
            return { x: Math.max(0, Math.floor(b.left - 8)), y: Math.max(0, Math.floor(b.top - 8)), width: Math.ceil(Math.min(b.width, innerWidth - b.left) + 16), height: Math.ceil(b.height + 16) };
        }, r);
        const shot = async (r) => PNG.sync.read(await page.screenshot({ clip: clips[r] }));
        await page.addStyleTag({ content: ".mark-line, .mark-slide { animation-name: none !important; }" });
        await page.waitForTimeout(150);
        const VARIANTS = {
            copyLineHeight: ".mark-slide > * { line-height: normal !important; }",
            noIsolation: "[data-ink] { isolation: auto !important; }",
            layerZAuto: ".mark-layer { z-index: auto !important; }",
            noClip: ".mark-line { overflow: visible !important; }",
            wrapNormal: ".mark-line { white-space: normal !important; }",
            noPad: ".mark-line { padding-inline: 0 !important; }",
            slideInline: ".mark-slide { display: inline !important; }",
        };
        const landed = {}, shots = {};
        for (const r of ROWS) landed[r] = await shot(r);
        for (const [name, css] of Object.entries(VARIANTS)) {
            await page.evaluate((css) => { const t = document.createElement("style"); t.id = "variant"; t.textContent = css; document.head.appendChild(t); }, css);
            await page.waitForTimeout(150);
            shots[name] = {};
            for (const r of ROWS) shots[name][r] = await shot(r);
            await page.evaluate(() => document.getElementById("variant").remove());
        }
        await page.evaluate(() => { for (const s of document.querySelectorAll("style")) if (s.textContent.includes("animation-name: none !important")) s.remove(); });
        await page.waitForFunction((rows) => rows.every((r) => (window.__drawn ?? []).includes(r)), ROWS, { timeout: 20_000 }).catch(() => {});
        await page.waitForTimeout(400);
        const res = {};
        for (const r of ROWS) { const rest = await shot(r); res[r] = { asBuilt: diff(landed[r], rest).pixels, ...Object.fromEntries(Object.keys(VARIANTS).map((v) => [v, diff(shots[v][r], rest).pixels])) }; }
        writeFileSync(outFile, JSON.stringify({ engine, version: browser.version(), shape, rows: res }, null, 1));
        for (const [k, v] of Object.entries(res)) console.log(k.padEnd(8), JSON.stringify(v));
    } finally { await context.close(); }
} finally { await browser.close(); }
