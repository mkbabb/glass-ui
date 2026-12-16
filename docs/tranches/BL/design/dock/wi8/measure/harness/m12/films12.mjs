// films12.mjs <port> <tag> [--engine chromium|webkit] [--q <query>]: MEASURE-12 part H.3, the resume (RU-261, hard
// cell 1 every way). cells12's `films` cell (w-films, atlas's figure head row with its lift as ChartFrame.css has it)
// run every way the films did, in three takes: opened by a hover and closed by a press outside; opened by a press and
// closed by Escape with focus moved into the dock first (the cell focuses the dock's first seat by script, then presses
// Escape with the pointer still on the dock); opened by a hover and closed by a pick (a seat pressed, then the pointer
// leaves: "a hover-opened dock the pointer leaves after a seat press collapses at once", README; read for 7.5 s, so a
// fold that waits for the dock's linger is read too). Light and dark (the page's `dark` class and the context's scheme), at
// 1440 and 390, fine. Every frame for 1300 ms from each act (the pick's for 1500 ms, the pointer leaving 80 ms after
// the press): the key's and the figure's boxes against their rest, the dock's seat in the row (the tools box) against
// its rest width, whether the seat is lifted, and the dock's posture at the act's end (an act that leaves the dock
// in the posture it found is printed "did not open" or "did not close", never judged as a pass). GREEN when nothing
// beside the dock moves (0.5 px) and the seat keeps its rest width in every frame of every way. `--q '&lift=expanded'`
// with the `films-held` build is the plant (10.1.2's composition). One browser per run, a context per cell, closed in
// finally. Log: logs/m12-films-<tag>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const extra = a.includes("--q") ? a[a.indexOf("--q") + 1] : "";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, tag, extra, cells: [] };
const SEL = "[data-testid=w-films]";
const FR = (ms) => new Promise((res) => {
    const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; };
    const rows = [], t0 = performance.now();
    const tick = () => {
        const d = document.querySelector("[data-testid=w-films]");
        rows.push({ t: performance.now() - t0, key: q("[data-testid=w-films-key]"), fig: q("[data-testid=w-films-figure]"), tools: q(".m11-films__tools"), lifted: getComputedStyle(document.querySelector("[data-testid=w-films-seat]")).position === "absolute", open: d.classList.contains("expanded"), morph: d.hasAttribute("data-morphing") });
        if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows);
    };
    requestAnimationFrame(tick);
});
const REST = () => { const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }; return { key: q("[data-testid=w-films-key]"), fig: q("[data-testid=w-films-figure]"), tools: q(".m11-films__tools") }; };
const judge = (phase, fr, rest, want) => {
    let mv = 0, what = "", seat = 0; const moved = [];
    for (const f of fr) {
        let fm = 0;
        for (const k of ["key", "fig"]) { const d = Math.max(...f[k].map((v, i) => Math.abs(v - rest[k][i]))); fm = Math.max(fm, d); if (d > mv) (mv = d), (what = `${k} at ${f.t.toFixed(0)} ms`); }
        if (fm > 0.5) moved.push(f.t);
        seat = Math.max(seat, Math.abs(f.tools[2] - rest.tools[2]));
    }
    const gaps = fr.slice(1).map((f, i) => f.t - fr[i].t).sort((x, y) => x - y);
    const end = fr.at(-1)?.open ?? null;
    const reached = want === "open" ? end === true : end === false;
    return { phase, frames: fr.length, largestGap: +(gaps.at(-1) ?? 0).toFixed(1), move: +mv.toFixed(2), what: what + (moved.length ? `, ${moved.length} frames moved, ${moved[0].toFixed(0)} to ${moved.at(-1).toFixed(0)} ms` : ""), seat: +seat.toFixed(2), liftedFrames: fr.filter((f) => f.lifted).length, morphFrames: fr.filter((f) => f.morph).length, endOpen: end, reached };
};
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    for (const scheme of ["light", "dark"]) for (const w of [1440, 390]) {
        const c = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-films${extra}`);
            await p.waitForSelector(SEL, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready);
            if (scheme === "dark") { await p.evaluate(() => document.documentElement.classList.add("dark")); await sleep(300); }
            await p.mouse.move(4, 890); await sleep(1200);
            const sch = await p.evaluate(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
            const rest = await p.evaluate(REST);
            const bx = await p.locator(SEL).boundingBox();
            const centre = [bx.x + bx.width / 2, bx.y + bx.height / 2];
            const phases = [];
            const run = async (phase, want, act, ms = 1300) => { const fP = p.evaluate(FR, ms); await sleep(20); await act(); phases.push(judge(phase, await fP, rest, want)); };
            const settleFolded = async () => { await p.mouse.move(4, 890); for (let k = 0; k < 40; k++) { if (await p.evaluate((s) => document.querySelector(s).classList.contains("collapsed") && !document.querySelector(s).hasAttribute("data-morphing"), SEL)) break; await sleep(200); } await sleep(400); };
            // A: opened by a hover, closed by a press outside
            await run("open (hover)", "open", () => p.mouse.move(...centre));
            await run("close (press outside)", "closed", () => p.mouse.click(4, 890));
            await settleFolded();
            // B: opened by a press (the pointer arrives and presses at once), focus moved into the dock, closed by Escape
            await run("open (press)", "open", async () => { await p.mouse.move(...centre); await p.mouse.down(); await p.mouse.up(); });
            const focused = await p.evaluate(() => { const s = document.querySelector("[data-testid=w-films] .dock-layer--full [data-glass-dock-seat], [data-testid=w-films] .dock-layer--full button"); s?.focus(); return !!s && document.activeElement === s ? (s.getAttribute("aria-label") ?? s.tagName) : null; });
            await sleep(150);
            await run("close (Escape, focus in the dock)", "closed", () => p.keyboard.press("Escape"));
            await settleFolded();
            // C: opened by a hover, closed by a pick (a seat pressed, then the pointer leaves the dock)
            await run("open (hover, for the pick)", "open", () => p.mouse.move(...centre));
            const seat = await p.evaluate(() => { const e = document.querySelector("[data-testid=w-films-table]"); const r = e?.getBoundingClientRect(); return r && r.width > 0 ? [r.left + r.width / 2, r.top + r.height / 2] : null; });
            if (seat) await run("close (pick, then the pointer leaves)", "closed", async () => { await p.mouse.move(...seat, { steps: 2 }); await p.mouse.down(); await p.mouse.up(); await sleep(80); await p.mouse.move(4, 890); }, 7500);
            else phases.push({ phase: "close (pick)", missing: "no seat to pick" });
            const cell = { scheme, schemeRead: sch, w, focused, phases };
            const judged = phases.filter((r) => !r.missing);
            cell.ok = judged.every((r) => r.move <= 0.5 && r.seat <= 0.5) && judged.every((r) => r.reached);
            cell.unreached = judged.filter((r) => !r.reached).map((r) => r.phase);
            out.cells.push(cell);
            console.log(`films ${scheme} ${w}${extra ? ` (${extra})` : ""}${sch !== scheme ? ` [read ${sch}]` : ""}: ${phases.map((r) => r.missing ? `${r.phase}: ${r.missing}` : `${r.phase} ${r.frames} frames (gap ${r.largestGap}), beside the dock ${r.move} px${r.what ? ` (${r.what})` : ""}, the seat ${r.seat} px off its rest width, lifted on ${r.liftedFrames}, ${r.reached ? (r.endOpen ? "open" : "folded") : r.endOpen ? "DID NOT CLOSE" : "DID NOT OPEN"}`).join(" | ")}; focus moved to ${focused} -> ${cell.ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }
} finally {
    if (browser) await browser.close();
    writeFileSync(new URL(`../../logs/m12-films-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
}
