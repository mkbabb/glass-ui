// h5indic11.mjs <port> <out.json>: MEASURE-11 part H5, RU-207's cause read (Chromium, the GPU lane's CPU throttle by CDP).
// On a build planted with `diag-indic` (m11/plant11.py: each pass down the indicator's landing path pushes its three
// flags to window.__indic), w-flow folded and opened by a hover, at 1x and at 4x CPU throttle, three times each: which
// condition fired (`!placed`, `!inView`, `landing`), how often, and when from the hover. One browser, a context per take.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const [, , port, out] = process.argv;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const res = [];
try {
    for (const rate of [1, 4]) for (let k = 1; k <= 3; k++) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const p = await c.newPage();
            const cdp = await c.newCDPSession(p);
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-flow`);
            await p.waitForSelector("[data-testid=w-flow]"); await p.mouse.move(4, 890); await sleep(1200);
            await cdp.send("Emulation.setCPUThrottlingRate", { rate });
            await p.evaluate(() => { window.__indic = []; window.__t0 = performance.now(); });
            const bx = await p.locator("[data-testid=w-flow]").boundingBox();
            await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2);
            await sleep(1500 * rate);
            const ev = await p.evaluate(() => (window.__indic || []).map((e) => ({ ...e, t: +(e.t - window.__t0).toFixed(1) })).filter((e) => e.t >= 0));
            const n = (f) => ev.filter(f).length;
            res.push({ rate, take: k, landings: ev.length, notPlaced: n((e) => e.notPlaced), notInView: n((e) => e.notInView), landing: n((e) => e.landing), ev: ev.slice(0, 12) });
            console.log(`indic ${rate}x take ${k}: ${ev.length} passes down the landing path after the hover; !placed ${n((e) => e.notPlaced)}, !inView ${n((e) => e.notInView)}, landing ${n((e) => e.landing)}; first at ${ev[0]?.t ?? "-"} ms (${ev.slice(0, 6).map((e) => `${e.t}:${e.notPlaced ? "P" : ""}${e.notInView ? "V" : ""}${e.landing ? "L" : ""}`).join(" ")})`);
        } finally { await c.close(); }
    }
} finally { await b.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
