// What the touch areas cost, against a limit: the script a finger going down runs, and
// the reading after a control has mounted, come into view or changed size. The demo's busiest
// pages at 390, then a table of size-7 Buttons 4px apart, three a row, as fast as this machine is
// and at a CPU slowed 4 times. node cost.mjs --build on-lanes [--eng webkit]
// WebKit reads its clock in whole ms and can't be slowed, so there it is the tables alone.
import { createRequire } from "node:module"; import { build, eng, out, serve, sleep } from "./lib.mjs";
const pw = createRequire(new URL("../trees/tree/package.json", import.meta.url))("playwright");
// ms: the median touch, and the slowest reading after a change. Slowed, a touch stays inside a frame.
const LIMIT = { 1: { touch: 3, change: 10 }, 4: { touch: 12, change: 30 } };
const demo = await serve(out("demo")), site = await serve(out("w")), browser = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}); let bad = 0, all = 0;
const at = (s, q) => `http://127.0.0.1:${s.address().port}${q}`;
// The reading waits 80ms for a run of changes to end, so it is the one 80ms timer that is timed.
const time = () => { window.reads = []; const real = window.setTimeout; window.setTimeout = (f, ms, ...a) => real(ms === 80 && typeof f === "function" ? () => { const t = performance.now(); f(); document.body.getBoundingClientRect(); window.reads.push(performance.now() - t); } : f, ms, ...a); };
const touch = async () => {
    const seen = [...document.querySelectorAll("glass-hit")].map((a) => a.parentElement.getBoundingClientRect()).filter((r) => r.width && r.bottom > 0 && r.top < innerHeight);
    const r = seen[seen.length >> 1] ?? { x: 195, y: 400, width: 0, height: 0 }, t = [];
    for (let i = 0; i < 21; i++) {
        const e = new Event("touchstart"); Object.defineProperty(e, "changedTouches", { value: [{ clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 }] });
        document.body.getBoundingClientRect(); const a = performance.now(); window.dispatchEvent(e); document.body.getBoundingClientRect(); t.push(performance.now() - a); await new Promise((q) => setTimeout(q, 20));
    }
    t.sort((x, y) => x - y); window.reads.length = 0;
    // A change of size reads every area on the screen.
    const one = document.querySelector("glass-hit")?.parentElement; if (one) for (const w of ["60px", ""]) { one.style.width = w; await new Promise((q) => setTimeout(q, 400)); }
    return { areas: document.querySelectorAll("glass-hit").length, seen: seen.length, touch: +t[10].toFixed(2), most: +t[20].toFixed(2), change: +Math.max(0, ...window.reads).toFixed(2) };
};
try {
    for (const [name, url] of [...(eng === "webkit" ? [] : ["/display/buttons", "/forms/select", "/data/data-table", "/data/timeline", "/navigation/tabs", "/dock"]).map((r) => [r, at(demo, r)]), ...[30, 75, 150, 300, 900].map((n) => [`table of ${n}`, at(site, `/?t=light&s=crowd&n=${n}`)])]) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
        try {
            const p = await ctx.newPage(); await p.addInitScript(time); await p.goto(url); await p.waitForSelector("main p, main h1", { timeout: 15000 }); await sleep(900); const c = eng === "webkit" ? null : await ctx.newCDPSession(p);
            for (const rate of c ? [1, 4] : [1]) { await c?.send("Emulation.setCPUThrottlingRate", { rate }); const d = await p.evaluate(touch), ok = d.touch <= LIMIT[rate].touch && d.change <= LIMIT[rate].change; all++; if (!ok) bad++; console.log(ok ? "PASS" : "FAIL", name, `cpu/${rate}`, JSON.stringify(d)); }
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); for (const s of [demo, site]) { s.close(); s.closeAllConnections?.(); } }
console.log(`${all - bad}/${all} cost ${build} ${eng}, limits ${JSON.stringify(LIMIT)}`);
process.exit(0);
