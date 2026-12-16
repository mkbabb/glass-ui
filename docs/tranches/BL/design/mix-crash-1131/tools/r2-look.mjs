// r2-look.mjs <engine> <out.json>: open safari-look.html at each cell in a fresh context and
// read whether the page dies, the line under the box and the edge's computed colour.
// engine: chromium; webkit (2311, the build glass's Playwright 1.61.1 resolves); webkit-2287
// (by executablePath, under 1.61.1); webkit-2370 and webkit-2388, each driven by the
// playwright-core that installed it (1.64.1 and 1.65.0, read-only). One browser per run;
// each context and the browser close in finally.
import { writeFileSync } from "node:fs";

const [engine = "webkit", out] = process.argv.slice(2);
const build = engine.match(/^webkit-(\d+)$/)?.[1];
const DRIVER = {
    2370: "/Users/mkbabb/Programming/gregg/node_modules/playwright-core/index.mjs",
    2388: "/Users/mkbabb/Programming/speedtest/node_modules/playwright-core/index.mjs",
};
const GLASS = "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const { chromium, webkit } = await import(DRIVER[build] ?? GLASS);
const exe = build ? `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${build}/pw_run.sh` : undefined;
const type = engine === "chromium" ? chromium : webkit;
const PAGE = "file:///Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/safari-look.html";
const CELLS = ["none", "one", "knobs", "ink", "dark"];

const browser = await type.launch(exe ? { executablePath: exe } : {});
const rows = [];
try {
    for (const cell of CELLS) {
        const ctx = await browser.newContext({ viewport: { width: 800, height: 400 } });
        const row = { engine, version: browser.version(), cell, crashed: false, said: null, error: null };
        try {
            const page = await ctx.newPage();
            page.on("crash", () => (row.crashed = true));
            await page.goto(`${PAGE}#${cell}`, { timeout: 15000 });
            await page.waitForTimeout(cell === "dark" ? 1800 : 600);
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
