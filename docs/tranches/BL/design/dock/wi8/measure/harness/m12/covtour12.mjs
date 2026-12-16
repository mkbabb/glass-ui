// covtour12.mjs <port> <out.json> <selectors.json>: MEASURE-12 part H.4, the resume (RU-268 (c) as amended M10): the
// harness cells' share of the coverage table, Chromium. On the measure page's build with source maps (dist-tip), with
// Playwright's JS coverage on (block coverage, kept across navigations), a tour of the harness cells the gates read:
// each cell loaded at 1440 fine (and the run cells at 390 coarse), opened by a hover or a tap, a seat pressed, a key
// walk (Tab, the arrows, Home, End), Escape, a press outside, the pointer left for the dock's wait, and the same cells
// again under Reduce Motion and in dark. CSS is read by selector use: at every state the tour reaches, each selector of
// the dock's own style files (<selectors.json>, m12/covmap12.mjs's extraction: its pseudo-classes and pseudo-elements
// stripped to the element they style) is tested with querySelector, and the set matched anywhere is written. One
// browser, one page per cell group, closed in finally. Out: the raw coverage (url, source map url, functions) and the
// matched selectors.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [port, outFile, selFile] = process.argv.slice(2);
const SELS = [...new Set(JSON.parse(readFileSync(selFile, "utf8")).map((x) => x.test))];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = ["w-std", "w-pill", "w-seat", "w-trigr", "w-ha", "w-vert", "w-cockpit", "w-ctl", "w-many", "w-films", "w-xf", "w-tall", "w-seatset184", "w-ringd", "w-vpane", "w-toolbar", "w-arail11", "w-greggfig", "w-rounded", "w-roundf", "w-gregg", "w-twoline", "w-transport", "w-speedtest", "w-drawer"];
const matched = new Set();
const states = { n: 0 };
const sample = async (p) => { const m = await p.evaluate((sels) => sels.filter((s) => { try { return !!document.querySelector(s); } catch { return false; } }), SELS.filter((s) => !matched.has(s))); for (const s of m) matched.add(s); states.n++; };
const b = await pw.chromium.launch({ headless: true });
const out = { cells: [], js: [] };
try {
    for (const variant of ["fine", "coarse", "reduce", "dark"]) {
        const c = await b.newContext({ viewport: variant === "coarse" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, colorScheme: variant === "dark" ? "dark" : "light", ...(variant === "reduce" ? { reducedMotion: "reduce" } : {}), ...(variant === "coarse" ? { hasTouch: true, isMobile: true } : {}) });
        const p = await c.newPage();
        await p.coverage.startJSCoverage({ resetOnNavigation: false, reportAnonymousScripts: false });
        try {
            for (const cell of CELLS) {
                try {
                    await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${cell}`); await sleep(700);
                    if (variant === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
                    const docks = await p.evaluate(() => [...document.querySelectorAll(".glass-dock")].map((d, i) => { d.setAttribute("data-cov", String(i)); const r = d.getBoundingClientRect(); return { i, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; }).filter((d) => d.w > 0));
                    await sample(p);
                    for (const d of docks.slice(0, 3)) {
                        if (variant === "coarse") await p.touchscreen.tap(d.x, d.y); else await p.mouse.move(d.x, d.y, { steps: 3 });
                        await sleep(120); await sample(p); await sleep(700); await sample(p);
                        const seat = await p.evaluate((i) => { const s = [...document.querySelectorAll(`[data-cov="${i}"] [data-glass-dock-seat], [data-cov="${i}"] button`)].find((e) => e.getBoundingClientRect().width > 8 && !e.matches("[aria-current], [aria-pressed=true]")); const r = s?.getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, d.i);
                        if (seat) { if (variant === "coarse") await p.touchscreen.tap(seat.x, seat.y); else { await p.mouse.move(seat.x, seat.y); await p.mouse.down(); await sleep(80); await sample(p); await p.mouse.up(); } await sleep(400); await sample(p); await p.keyboard.press("Escape"); await sleep(300); }
                        for (const k of ["Tab", "ArrowRight", "ArrowRight", "End", "Home", "ArrowLeft", "Escape"]) { await p.keyboard.press(k); await sleep(90); }
                        await sample(p);
                        if (variant === "coarse") await p.touchscreen.tap(4, 830); else await p.mouse.click(4, 890);
                        await sleep(100); await sample(p); await sleep(700); await sample(p);
                    }
                    if (variant === "fine") { await p.mouse.move(4, 890); await sleep(6500); await sample(p); }
                    out.cells.push({ variant, cell, docks: docks.length });
                } catch (e) { out.cells.push({ variant, cell, error: String(e).slice(0, 160) }); }
            }
        } finally {
            const cov = await p.coverage.stopJSCoverage();
            for (const e of cov) if (/\/assets\/.*\.js/.test(e.url)) out.js.push({ variant, url: e.url, functions: e.functions });
            await c.close();
        }
        console.log(`covtour ${variant}: ${out.cells.filter((x) => x.variant === variant && !x.error).length} cells, ${matched.size} selectors matched so far over ${states.n} states`);
    }
} finally {
    await b.close();
    out.matched = [...matched]; out.states = states.n;
    writeFileSync(outFile, JSON.stringify(out));
}
