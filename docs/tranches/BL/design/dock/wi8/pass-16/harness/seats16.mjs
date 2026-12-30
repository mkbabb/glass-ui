// seats16.mjs <port> <tag> [--engine chromium|webkit] [--cells films,seats,swap,gag,gregg,plate] [--w 1440,390] [--motion full,reduce]
//   [--move none,above,stick] [--takes 1]: the sixteenth pass's cells. One browser a run, a context a take, closed in finally.
// The recorder is m15/row15.mjs's: each box read after its frame has painted, stamped with the frame's own time, so
// m15/cont15.py judges the rows. A row whose read comes after a change the page made since its frame's callback is a layout no frame
// paints; it is marked stale and cont15 leaves it out. Added: the folded face's words (.dock-summary__words), and in `plate` the Filters seat's own
// box, pads and written translate (row.seat), so the site's step and glass's are told apart.
//   films  atlas's figure header; the Table button arrives in the folded dock and leaves it
//   seats  the bare row, the same; swap  the bare row with an open dock that changes its two faces
//   gag    gaggle's search bar, the letter's two steps taken; gregg  gregg's figure dock, its branch out, by a press
//   plate  atlas's rows in one plate at 390, the Filters button leaving and coming back; platek  the same with the
//          button's start pad kept as it leaves
// The page before each change of films, seats and swap (--move): none; above, a 40 px block put above the row while the dock
// rests; stick, the row sticky and the page scrolled 900 px. Out: readings/rows/<tag>.<engine>.json.gz.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const a = process.argv.slice(2), [port, tag] = a;
const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d), list = (n, d) => opt(n, d).split(",");
const engine = opt("--engine", "chromium"), takes = +opt("--takes", 1), cells = list("--cells", "films"), widths = list("--w", "1440,390").map(Number);
const URLS = { films: "r-films&seat=arrive", seats: "r-seats", swap: "r-seats&swap=1", gag: "r-gaggle&kept=1&cap=keep", gregg: "r-gregg", plate: "r-plate", platek: "r-plate&turn=keep" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const INIT = () => {
    window.__loopErr = 0; window.addEventListener("error", (e) => { if (/ResizeObserver/.test(e.message ?? "")) window.__loopErr++; }, true);
    const names = new WeakMap(), seen = {};
    const nameOf = (e) => { if (names.has(e)) return names.get(e); const s = e.closest("[aria-label]:not(.glass-dock)"); const w = (s?.getAttribute("aria-label") ?? "") || e.closest("[data-testid]")?.dataset.testid || ""; const k = `${w} ${e.tagName === "svg" ? "icon" : e.tagName === "INPUT" ? "field" : "word"}`; seen[k] = (seen[k] ?? 0) + 1; const n = seen[k] > 1 ? `${k} ${seen[k]}` : k; names.set(e, n); return n; };
    const op = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none") return 0; if (cs.display !== "contents") o *= +cs.opacity; if (n === e && cs.visibility === "hidden") return 0; } return o; };
    const R = (r) => [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2));
    window.__rec = (ms) => new Promise((res) => {
        const d = document.querySelector("[data-testid=dock],[data-testid=w-greggfig]"); const rows = []; let t0 = null, n = 0, over = false; const ch = new MessageChannel();
        ch.port1.onmessage = (m) => {
            const [ts, cb] = m.data, pl = d.querySelector(":scope > .dock-plate"), cp = d.querySelector(".dock-capsule-plate");
            const row = { t: +(ts - t0).toFixed(2), tn: +(performance.now() - t0).toFixed(2), src: "frame", stale: window.__act >= cb, plate: R(pl.getBoundingClientRect()), root: R(d.getBoundingClientRect()), els: {}, nb: {} };
            if (cp && op(cp) >= 0.1) { const c = cp.getBoundingClientRect(); row.edges = { "capsule left": +c.left.toFixed(2), "capsule right": +c.right.toFixed(2) }; }
            for (const e of d.querySelectorAll("svg, .dock-word, .dock-summary__words, .r-place, .r-fold__place, input")) { const o = op(e); if (o < 0.01) continue; const b = e.getBoundingClientRect(); if (b.width) row.els[nameOf(e)] = [...R(b), +o.toFixed(3)]; }
            for (const e of document.querySelectorAll("[data-nb]")) row.nb[e.dataset.nb] = R(e.getBoundingClientRect());
            const f = d.querySelector("[data-seat=filters]"); if (f) { const cs = getComputedStyle(f); row.seat = { box: R(f.getBoundingClientRect()), pad: [cs.paddingLeft, cs.paddingRight].map(parseFloat), translate: cs.translate, lx: f.offsetLeft }; }
            rows.push(row); if (!--n && over) res(rows);
        };
        const tick = (ts) => { t0 ??= ts; n++; ch.port2.postMessage([ts, performance.now()]); if (ts - t0 < ms) requestAnimationFrame(tick); else over = true; }; requestAnimationFrame(tick);
    });
};
const out = { engine, tag, records: [] };
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const cell of cells) for (const w of /^plate/.test(cell) ? [390] : widths) for (const motion of list("--motion", "full,reduce")) for (const move of /films|seats|swap/.test(cell) ? list("--move", "none,above,stick") : ["none"]) for (let take = 1; take <= takes; take++) {
        const c = await b.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, reducedMotion: motion === "reduce" ? "reduce" : "no-preference" }); await c.addInitScript(INIT);
        try {
            const p = await c.newPage(), perr = []; p.on("pageerror", (e) => perr.push(e.message.slice(0, 140)));
            await p.goto(`http://127.0.0.1:${port}/?cell=${URLS[cell]}`); await p.waitForFunction(() => window.__animReady, null, { timeout: 30000 }); await p.mouse.move(4, 4); await sleep(900);
            if (move === "stick") { await p.evaluate(() => { const r = document.querySelector("[data-testid=row]"); r.style.position = "sticky"; r.style.top = "0px"; r.style.zIndex = "2"; document.querySelector("main").append(Object.assign(document.createElement("div"), { style: "block-size:3000px;flex:none" })); }); await sleep(200); }
            let at = 0;
            const before = async () => {
                if (move === "above") await p.evaluate((n) => { const r = document.querySelector("[data-testid=row]"); r.before(Object.assign(document.createElement("div"), { style: "block-size:40px;flex:none" })); }, 0);
                if (move === "stick") await p.evaluate((y) => window.scrollTo(0, y), (at = at === 900 ? 300 : 900));
                await sleep(500);
            };
            const act = async (phase, ms, go, x = {}) => {
                const e0 = await p.evaluate(() => window.__loopErr), P = p.evaluate((q) => window.__rec(q), ms); await sleep(40); await go(); const rows = await P, loopErrors = (await p.evaluate(() => window.__loopErr)) - e0;
                out.records.push({ cell, w, how: `${motion}/${move}`, take, phase, reduced: motion === "reduce", ...x, loopErrors, pageErrors: perr.splice(0), rows });
            };
            if (/films|seats/.test(cell)) {
                await before(); await act("a seat arrives", 900, () => p.evaluate(() => ((window.__act = performance.now()), window.__seat(true)))); await sleep(200);
                await before(); await act("a seat leaves", 900, () => p.evaluate(() => ((window.__act = performance.now()), window.__seat(false))));
            } else if (cell === "swap") {
                await before(); await act("the short face to the long", 900, () => p.evaluate(() => ((window.__act = performance.now()), window.__swap()))); await sleep(200);
                await before(); await act("the long face to the short", 900, () => p.evaluate(() => ((window.__act = performance.now()), window.__swap())));
            } else if (cell === "gag") {
                const s = await p.locator("[data-seat=search]").boundingBox(), press = (q) => p.mouse.click(q.x + q.width / 2, q.y + q.height / 2);
                await act("search opens, by its seat", 1100, () => press(s)); await sleep(200); await p.keyboard.type("ab"); await act("search closes, by Escape", 1100, () => p.keyboard.press("Escape")); await sleep(200);
                await act("search opens again, by the key", 1100, () => p.keyboard.press("/")); await sleep(200); await act("search closes, by a press outside", 1100, () => p.mouse.click(8, 8));
            } else if (cell === "gregg") {
                const q = await p.locator("[data-testid=w-greggfig-face]").boundingBox();
                await act("open", 1200, () => p.mouse.click(q.x + q.width / 2, q.y + q.height / 2)); await sleep(300); await act("fold", 1000, () => p.mouse.click(8, 500));
            } else {
                await act("the Filters seat leaves", 800, () => p.evaluate(() => window.__filters(false))); await sleep(200); await act("the Filters seat comes back", 1000, () => p.evaluate(() => window.__filters(true)));
            }
        } finally { await c.close(); }
    }
} finally {
    await b.close(); const dir = new URL("./../readings/rows/", import.meta.url); mkdirSync(dir, { recursive: true });
    writeFileSync(new URL(`${tag}.${engine}.json.gz`, dir), gzipSync(JSON.stringify(out)));
    console.log(`${out.records.length} records, loop errors ${out.records.reduce((n, r) => n + r.loopErrors, 0)}, page errors ${out.records.reduce((n, r) => n + r.pageErrors.length, 0)}`);
}
