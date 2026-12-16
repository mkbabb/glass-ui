// cells.mjs <engine> <out.json>: open edge-cells.html at each cell in a fresh context and read
// whether the page dies and the line it prints. One browser per run; each context and the
// browser close in finally.
// engine: chromium or webkit (glass's playwright-core 1.61.1, so WebKit 2311); webkit-2287
// (by executablePath under 1.61.1); webkit-2336 and webkit-2359 (installed into the session
// scratchpad by playwright-core 1.62.0 and 1.63.0, each driven by its own); webkit-2370
// (playwright-core 1.64.1, read-only from another checkout).
import { writeFileSync } from "node:fs";

const [engine = "webkit", out] = process.argv.slice(2);
const build = engine.match(/^webkit-(\d+)$/)?.[1];
const S = "/private/tmp/claude-504/s/988127592248/scratchpad/pw";
const CACHE = `${process.env.HOME}/Library/Caches/ms-playwright`;
const GLASS = "/Users/mkbabb/Programming/glass-ui/node_modules/playwright-core/index.mjs";
const DRIVER = {
    2336: `${S}/1.62.0/package/index.mjs`,
    2359: `${S}/1.63.0/package/index.mjs`,
    2370: "/Users/mkbabb/Programming/gregg/node_modules/playwright-core/index.mjs",
};
const EXE = {
    2287: `${CACHE}/webkit-2287/pw_run.sh`,
    2336: `${S}/browsers/webkit-2336/pw_run.sh`,
    2359: `${S}/browsers/webkit-2359/pw_run.sh`,
    2370: `${CACHE}/webkit-2370/pw_run.sh`,
};
const { chromium, webkit } = await import(DRIVER[build] ?? GLASS);
const type = engine === "chromium" ? chromium : webkit;
// A third argument "look" opens the build seat's safari-look.html at its five cells instead.
const look = process.argv[4] === "look";
const DIR = "file:///Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131";
const PAGE = look ? `${DIR}/safari-look.html` : `${DIR}/critic-r2/edge-cells.html`;
const CELLS = look
    ? ["none", "one", "knobs", "ink", "dark"]
    : [
          "a-none", "a-knobs", "a-ink-root", "a-ink-dock", "a-ink-reg", "a-cc-one", "a-cc-both", "a-slides",
          "b-none", "b-static", "b-slides",
      ];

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
