// bdiag13.mjs <port> <log.json>: MEASURE-13 part H.3, B's first open frame on the bare row (RU-356): diag13-b's log of
// each write (the width read at the open's start, the side, each margin write with the root's width then) beside the
// legend read after each painted frame, Chromium, light, 1440. One browser, one context, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [port, logFile] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await pw.chromium.launch({ headless: true });
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const p = await c.newPage();
    await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-atlas`);
    await p.waitForSelector("[data-testid=w-atlas]"); await sleep(2200); await p.mouse.move(2, 880); await sleep(400);
    await p.evaluate(() => { window.__rows = []; const t0 = performance.now(); const tick = () => { const e = document.querySelector("[data-testid=w-atlas]"); const l = document.querySelector("[data-testid=w-atlas-legend]").getBoundingClientRect(); window.__rows.push({ t: performance.now(), legend: +l.left.toFixed(2), w: +e.getBoundingClientRect().width.toFixed(2), ms: getComputedStyle(e).marginInlineStart, cls: e.className.slice(0, 40), morph: e.hasAttribute("data-morphing") }); if (performance.now() - t0 < 900) requestAnimationFrame(frame); }; const frame = () => { const ch = new MessageChannel(); ch.port1.onmessage = tick; ch.port2.postMessage(0); }; requestAnimationFrame(frame); });
    const f = await p.locator("[data-testid=w-atlas] .dock-layer--summary").first().boundingBox();
    await p.mouse.move(f.x - 8, f.y + f.height / 2); await p.mouse.move(f.x + f.width / 2, f.y + f.height / 2, { steps: 3 });
    await sleep(1200);
    const out = await p.evaluate(() => ({ log: window.__h13 ?? [], rows: window.__rows }));
    writeFileSync(logFile, JSON.stringify(out, null, 1));
    const ev = [...out.log.map((x) => ({ k: "B", ...x })), ...out.rows.map((x) => ({ k: "paint", ...x }))].sort((u, v) => u.t - v.t);
    let last = null; for (const e of ev) { if (e.k === "paint") { const s = JSON.stringify([e.legend, e.w, e.ms, e.morph]); if (s === last) continue; last = s; } console.log(e.t.toFixed(1), e.k, JSON.stringify({ ...e, t: undefined, k: undefined })); }
} finally { await b.close(); }
