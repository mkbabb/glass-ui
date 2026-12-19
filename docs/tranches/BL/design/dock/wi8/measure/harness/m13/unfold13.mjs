// unfold13.mjs <port> <log.json> [--engine chromium|webkit] [--takes 20]: MEASURE-13 part H.3, RU-341 as amended M1: the
// mutation records that reach followCurrent and watchCurrent after w-seat's unfold, on diag13's build. Each take a
// fresh context (1440, device scale 1): w-seat folded, the pointer moved onto its face (the hover opens it), 900 ms
// read. Printed per take: the flip's time, every record list on the path within 300 ms after it (its records' kind,
// target and added or removed nodes), and each currentSeatOf read on the path with its duration. A read that lays out a
// dirtied tree takes longer than one that does not; the trace's stacks are G-11's own witness (M's GPU lane).
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, logFile] = a;
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const engine = val("--engine", "chromium"); const TAKES = +val("--takes", 20);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, takes: [] };
let b;
try {
    b = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    for (let k = 0; k < TAKES; k++) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-seat`);
            await p.waitForSelector("[data-testid=w-seat]"); await sleep(1500); await p.mouse.move(2, 880); await sleep(300);
            await p.evaluate(() => { window.__h12 = []; });
            const f = await p.locator("[data-testid=w-seat] .dock-layer--summary").first().boundingBox();
            await p.mouse.move(f.x - 8, f.y + f.height / 2); await p.mouse.move(f.x + f.width / 2, f.y + f.height / 2, { steps: 3 });
            await sleep(900);
            const log = await p.evaluate(() => window.__h12 ?? []);
            const flip = log.find((e) => e.k === "flip" && e.open);
            const after = flip ? log.filter((e) => e.t >= flip.t && e.t <= flip.t + 300 && ["mo", "fc", "wc"].includes(e.k)) : [];
            out.takes.push({ k, flip: flip?.t ?? null, after });
            console.log(`take ${k}: flip ${flip ? "yes" : "no"};`, after.map((e) => e.k === "mo" ? `mo +${(e.t - flip.t).toFixed(1)} [${e.recs.map((r) => `${r.type}${r.attr ? ":" + r.attr : ""} ${r.tgt}${r.add.length ? " +" + r.add.join("+") : ""}${r.rem.length ? " -" + r.rem.join("-") : ""}`).join("; ")}]` : `${e.k} ${e.ms.toFixed(3)} ms${e.changed !== undefined ? (e.changed ? " changed" : "") : ""}`).join(" | "));
        } finally { await c.close(); }
    }
} finally { if (b) await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
