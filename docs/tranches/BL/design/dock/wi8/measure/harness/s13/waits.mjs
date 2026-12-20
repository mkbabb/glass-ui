// s13/waits.mjs <port> <log.json> [--engine chromium|webkit]: MEASURE-13 part S, RU-355 (C2, M10), two of cells13's
// waits read again. focus: cells13 focused the first seat of the folded run, which is inert, so focus never arrived and
// the dock never opened; here the first focusable element outside an inert subtree (the folded face) takes focus, the
// dock opens, and its blur is the cause's end. expand: cells13 started its clock after `expand()` returned; here the
// clock starts in the same task as the call. Each from its cause's end to the fold's flip, against 2,400 and 6,000 ms
// plus 120 ms and one frame. w-pill at 1440, one browser, a context per case, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, logFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, waits: [] };
const WATCH = (sel) => new Promise((res) => { const d = document.querySelector(sel); const t0 = performance.now(); let last = t0; const gaps = []; const tick = (t) => { if (last !== t0) gaps.push(t - last); last = t; if (!d.classList.contains("expanded")) { gaps.sort((x, y) => x - y); res({ at: performance.now() - t0, med: gaps[gaps.length >> 1] }); } else if (performance.now() - t0 < 12000) requestAnimationFrame(tick); else res({ at: null, med: null }); }; requestAnimationFrame(tick); });
let b;
try {
    b = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    for (const cause of ["focus", "expand"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const p = await c.newPage(); const sel = "[data-testid=w-pill]";
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-pill`); await p.waitForSelector(sel, { timeout: 30000 }); await p.mouse.move(4, 890); await sleep(900);
            let w, opened, what = "";
            if (cause === "focus") {
                what = await p.evaluate((s) => { const e = [...document.querySelectorAll(`${s} button, ${s} [tabindex]`)].find((x) => !x.closest("[inert]") && x.getClientRects().length); e?.focus(); return e ? `${e.tagName}.${e.className.toString().split(" ")[0]} focused ${document.activeElement === e}` : "none"; }, sel);
                await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {});
                opened = await p.evaluate((s) => document.querySelector(s).classList.contains("expanded"), sel); await sleep(900);
                w = await p.evaluate(({ s, W }) => { const r = (0, eval)(W)(s); document.activeElement?.blur(); return r; }, { s: sel, W: `(${WATCH})` });
            } else {
                w = await p.evaluate(({ s, W }) => { const r = (0, eval)(W)(s); window.__dockApi?.value?.expand(); return r; }, { s: sel, W: `(${WATCH})` });
                opened = true;
            }
            const want = cause === "focus" ? 2400 : 6000; const ok = w.at != null && w.at >= want && w.at <= want + 120 + w.med;
            out.waits.push({ cause, what, opened, foldMs: w.at, frame: w.med, want, ok });
            console.log(`${engine} waits ${cause}${what ? ` (${what})` : ""}: opened ${opened}, folds ${w.at?.toFixed(1)} ms after its cause ends (window ${want} to ${want} + 120 + one frame ${w.med?.toFixed(1)}) -> ${ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
} finally { if (b) await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
