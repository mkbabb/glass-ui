// s13/forced.mjs <port> <log.json> [--engine chromium|webkit]: MEASURE-13 part S, RU-349's witness. Under emulated forced
// colours (and without), a live dock (w-std) and a static dock (w-figure) on the measure page: the root's computed
// `--glass-level` and `--glass-grain-opacity`, and whether `(forced-colors: active)` matches. One browser, a context per
// cell, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, logFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const out = { engine, cells: [] };
let b;
try {
    b = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    for (const forced of ["none", "active"]) for (const cell of ["w-std", "w-figure"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, forcedColors: forced });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}`);
            await p.waitForSelector(`[data-testid=${cell}]`, { timeout: 30000 });
            const r = await p.evaluate((id) => { const d = document.querySelector(`[data-testid=${id}]`); const cs = getComputedStyle(d); return { matches: matchMedia("(forced-colors: active)").matches, level: cs.getPropertyValue("--glass-level").trim(), grain: cs.getPropertyValue("--glass-grain-opacity").trim(), mode: d.getAttribute("data-backdrop-mode") }; }, cell);
            out.cells.push({ forced, cell, ...r });
            console.log(`${engine} forced-colors ${forced} ${cell} (${r.mode ?? "live"}): matches ${r.matches}, --glass-level ${r.level}, grain ${r.grain}`);
        } finally { await c.close(); }
    }
} finally { if (b) await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
