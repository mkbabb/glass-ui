// g10t14.mjs <chromium|webkit> <wdist-dir> <out.json>: MEASURE-14 part H.2 and H.4 (RU-390 as amended M13-8, R13-8): G-10's
// cells (the invitation-form page, toggle in the run, Reduce Motion, 1440, static and live backdrop), opened by a hover and
// folded by a press outside, read per frame from the act for 450 ms: the posture flip's time (the root's `expanded` class
// changing) and `--dock-expand-t`, and every painting layer of the dock's plate, computed: background-color and -image,
// opacity, box-shadow, border colour, backdrop-filter, filter, and its ::before and ::after (content, background, opacity,
// box-shadow); the root's opacity and filter. m14/g10cmp14.py pairs the engines' rows at equal t (expand-t within 0.005)
// and names any layer whose computed value differs there. One browser, a context per cell, closed in finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { launch14, sleep } from "./dock14.mjs";
import { rendererOf } from "./blur14.mjs";
const [eng, dist, outFile] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const b = await launch14(eng); const out = { engine: eng, renderer: rendererOf(b, eng), cells: [] };
const REC = (ms) => new Promise((res) => {
    const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate"); const rows = []; const t0 = performance.now(); let flip = null; const ex0 = d.classList.contains("expanded");
    const L = (e, ps) => { const c = getComputedStyle(e, ps); return ps ? { content: c.content, bg: c.backgroundColor, bgi: c.backgroundImage, op: c.opacity, bs: c.boxShadow } : { bg: c.backgroundColor, bgi: c.backgroundImage, op: c.opacity, bs: c.boxShadow, bc: c.borderTopColor, bf: c.backdropFilter || c.webkitBackdropFilter, f: c.filter }; };
    const tick = () => { const now = performance.now() - t0; const ex = d.classList.contains("expanded"); if (flip == null && ex !== ex0) flip = now; const rc = getComputedStyle(d); rows.push({ t: +now.toFixed(1), sinceFlip: flip == null ? null : +(now - flip).toFixed(1), e: d.style.getPropertyValue("--dock-expand-t") || rc.getPropertyValue("--dock-expand-t").trim(), ex, morph: d.hasAttribute("data-morphing"), root: { op: rc.opacity, f: rc.filter }, plate: L(pl), before: L(pl, "::before"), after: L(pl, "::after") }); if (now < ms) requestAnimationFrame(tick); else res({ rows, flip }); };
    requestAnimationFrame(tick);
});
try {
    for (const bd of ["static", "live"]) for (const act of ["open", "fold"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
        await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
        try {
            const p = await c.newPage(); await p.goto(`http://w.test/?n=6&mount=closed&compact=0&cur=1&toggle=run${bd === "live" ? "&bd=live" : ""}`);
            await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await sleep(700);
            await p.mouse.move(8, 120); await sleep(400);
            const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            if (act === "fold") { await p.mouse.move(s.x, s.y, { steps: 2 }); await sleep(900); }
            const rp = p.evaluate(REC, 450); await sleep(20);
            if (act === "fold") await p.mouse.click(8, 120); else await p.mouse.move(s.x, s.y, { steps: 1 });
            const r = await rp; const rest = r.rows.at(-1);
            out.cells.push({ bd, act, flip: r.flip, rows: r.rows });
            const at120 = r.rows.find((x) => x.sinceFlip != null && x.sinceFlip >= 115);
            console.log(`g10t14 ${eng} ${bd} ${act}: flip at ${r.flip?.toFixed(1)} ms; ${r.rows.length} frames; at +${at120?.sinceFlip} ms from the flip e ${at120?.e}, plate bg ${at120?.plate.bg} op ${at120?.plate.op} bf ${at120?.plate.bf}; at rest e ${rest.e}, plate bg ${rest.plate.bg}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(out)); }
