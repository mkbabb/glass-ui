// r3-old.mjs <engine> <out.json>: open tools/r3-old-edges.html at each cell in a fresh
// context and read whether the page dies and the line it prints. One browser per run; each
// context and the browser close in finally.
// engine: chromium and webkit (glass's playwright-core 1.61.1, so WebKit 2311); webkit-2287
// (by executablePath under 1.61.1); webkit-2336 (Playwright 1.62.0's, in the session
// scratchpad, driven by its own playwright-core).
import { writeFileSync } from "node:fs";

const [engine = "webkit", out] = process.argv.slice(2);
const build = engine.match(/^webkit-(\d+)$/)?.[1];
const S = "/private/tmp/claude-504/s/988127592248/scratchpad/pw";
const CACHE = `${process.env.HOME}/Library/Caches/ms-playwright`;
const GLASS = "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const DRIVER = { 2336: `${S}/1.62.0/package/index.mjs` };
const EXE = { 2287: `${CACHE}/webkit-2287/pw_run.sh`, 2336: `${S}/browsers/webkit-2336/pw_run.sh` };
const { chromium, webkit } = await import(DRIVER[build] ?? GLASS);
const type = engine === "chromium" ? chromium : webkit;
const PAGE = "file:///Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/tools/r3-old-edges.html";
const CELLS = ["c3-edge", "c3-bg", "c7-edge"];

const browser = await type.launch(build && EXE[build] ? { executablePath: EXE[build] } : {});
const rows = [];
try {
    for (const cell of CELLS) {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 400 } });
        const row = { engine, version: browser.version(), cell, crashed: false, said: null, error: null };
        try {
            const page = await ctx.newPage();
            page.on("crash", () => (row.crashed = true));
            await page.goto(`${PAGE}#${cell}`, { timeout: 15000 });
            await page.waitForTimeout(600);
            row.said = await page.textContent("#said", { timeout: 3000 });
        } catch (e) {
            row.error = String(e.message ?? e).split("\n")[0].slice(0, 120);
        } finally {
            await ctx.close().catch(() => {});
        }
        rows.push(row);
        console.log(`${row.crashed ? "CRASH" : "alive"} | ${engine} ${row.version} | ${cell} | ${row.said ?? "-"}${row.error ? ` | ${row.error}` : ""}`);
    }
} finally {
    await browser.close().catch(() => {});
}
if (out) writeFileSync(out, JSON.stringify(rows, null, 2));
