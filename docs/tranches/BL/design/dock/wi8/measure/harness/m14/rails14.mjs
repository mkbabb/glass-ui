// rails14.mjs <port> <tag> [--engine chromium|webkit] [--wk 2287|2311] [--only gregg]: MEASURE-14 part H.4 (RU-385 as
// amended M13-3; RU-384's loop-error reader, C13-7). m12/rails12.mjs with three changes: (1) each phase's per-frame rows
// are kept in its record (`rows`: t, the plate's start and end edges, the title), so m14/cont14.py judges the plate by
// RU-384's continuity clause; (2) a loop-error reader: every `error` event whose message names ResizeObserver, and every
// page error, counted per phase (ORCH line 5's reader, m10/ro/roattr10.mjs's form); (3) WebKit runs 2287 or 2311
// (`--wk`), Chromium carries the GPU flags (m14/gpu.cjs). Out: logs/m14/rails-<tag>.<engine>[-2311].json.
// rails12.mjs <port> <tag> [--engine chromium|webkit] [--only home,rows,gregg]: MEASURE-12 part H.3, the resume.
// The host-writer cells on the measure page (m12/dock-wi8.vue), one browser per run, a context per take, closed in finally.
// Per frame of each phase: the root's box and computed `scale`, the dock plate's box (its four edges against the root's),
// the reads of the root's box the page makes in that frame (getBoundingClientRect on the root, counted by an init
// script: the carrier's syncs), `data-morphing` and `data-rail-resize`, and `--dock-expand-t`. Each phase prints the
// plate's largest one-frame move of each edge on screen against that edge's whole travel in the phase (law 7's form: a
// move of more than 40 % of the travel in one frame is a step), the plate's edges against the root at the phase's rest
// (bound 0.5 px), and the root reads per morph frame.
//   home   RU-290 (C2): atlas's home rail (w-ahome12) with its ride (Dock.css :101-117) in and out (`&homeride=0`),
//          folded at rest, bloomed by a hover on the crest and folded by collapse(), at 900 and 1024 px.
//   rows   RU-290 (C2): the open section rail (w-arows12) taking a row and losing one, with useRailResize and
//          :207-247 in (`&resize=1`) and out, at 1440.
//   gregg  RU-278 (C3): gregg's figure dock (w-greggfig) under Reduce Motion with its reduce branch in (`&branch=1`)
//          and out, opened by a press on its folded face and folded by a press outside, at 1440 and 390. Also per frame:
//          the title beside it (it moves 0 px in every frame) and each face's box and opacity (a face that shows,
//          over 0.1, moves 0 px on the root's axis).
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const WK = a_wk();
function a_wk() { const x = process.argv.slice(2); return x.includes("--wk") ? x[x.indexOf("--wk") + 1] : "2287"; }
const a = process.argv.slice(2); const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const ONLY = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["home", "rows", "gregg"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine, tag, rows: [] };
const INIT = (id) => {
    window.__loopErr = 0; window.addEventListener("error", (e) => { if (/ResizeObserver/.test(e.message ?? "")) window.__loopErr++; }, true);
    const B = Element.prototype.getBoundingClientRect; window.__bcr0 = B; window.__rr = { frame: 0, reads: {} };
    Element.prototype.getBoundingClientRect = function () { if (this.matches?.(`[data-testid=${id}]`)) { const k = window.__rr.frame; window.__rr.reads[k] = (window.__rr.reads[k] || 0) + 1; } return B.call(this); };
    const tick = () => { window.__rr.frame++; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
};
const FR = ([id, ms, extra]) => new Promise((res) => {
    const d = document.querySelector(`[data-testid=${id}]`); const B = window.__bcr0; const rows = [], t0 = performance.now();
    const eop = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== "contents") o *= +cs.opacity; if (cs.visibility === "hidden") return 0; } return o; };
    const tick = () => {
        const fr = window.__rr.frame; const r = B.call(d), pl = B.call(d.querySelector(":scope > .dock-plate")); const cs = getComputedStyle(d);
        const row = { t: +(performance.now() - t0).toFixed(1), reads: window.__rr.reads[fr - 1] || 0, root: [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)), plate: [pl.left, pl.top, pl.right, pl.bottom].map((v) => +v.toFixed(2)), scale: cs.scale, morph: d.hasAttribute("data-morphing"), resize: d.hasAttribute("data-rail-resize"), et: d.style.getPropertyValue("--dock-expand-t"), posture: d.classList.contains("collapsed") ? "f" : "o" };
        if (extra) {
            const tl = document.querySelector("[data-testid=w-greggfig-title]")?.getBoundingClientRect(); row.title = tl ? [+tl.left.toFixed(2), +tl.top.toFixed(2)] : null;
            row.faces = [...d.querySelectorAll(".dock-layer--summary, .dock-layer--full")].map((f) => { const q = B.call(f); return { k: f.classList.contains("dock-layer--summary") ? "summary" : "full", l: +q.left.toFixed(2), r: +q.right.toFixed(2), op: +eop(f).toFixed(3) }; });
        }
        rows.push(row);
        if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows);
    };
    requestAnimationFrame(tick);
});
const judge = (name, rows, opts = {}) => {
    const E = ["l", "t", "r", "b"];
    const steps = {}, travel = {};
    E.forEach((e, k) => { let m = 0, at = null; for (let i = 1; i < rows.length; i++) { const v = Math.abs(rows[i].plate[k] - rows[i - 1].plate[k]); if (v > m) (m = v), (at = rows[i].t); } steps[e] = { m: +m.toFixed(2), at }; travel[e] = +Math.abs(rows.at(-1).plate[k] - rows[0].plate[k]).toFixed(2); });
    const stepped = E.filter((e) => travel[e] > 1 && steps[e].m > 0.4 * travel[e]);
    const z = rows.at(-1); const rest = E.map((e, k) => +(z.plate[k] - z.root[k]).toFixed(2));
    const mv = rows.filter((r) => r.morph || r.resize);
    const reads = mv.map((r) => r.reads); const readFrames = reads.filter((v) => v > 0).length;
    const scaled = rows.filter((r) => r.scale && r.scale !== "none" && r.scale !== "1" && r.scale !== "1 1").length;
    const rec = { rows: rows.map((r) => ({ t: r.t, src: "frame", plate: [r.plate[0], r.plate[2]], title: r.title ?? null })), phase: name, frames: rows.length, morphFrames: mv.length, marked: { morph: rows.filter((r) => r.morph).length, resize: rows.filter((r) => r.resize).length, resizeOnly: rows.filter((r) => r.resize && !r.morph).length }, steps, travel, stepped, restAgainstRoot: rest, readFrames, readsMax: Math.max(0, ...reads), scaledFrames: scaled };
    if (opts.gregg) {
        const t0 = rows[0].title; rec.titleMove = t0 ? +Math.max(...rows.map((r) => (r.title ? Math.max(Math.abs(r.title[0] - t0[0]), Math.abs(r.title[1] - t0[1])) : 0))).toFixed(2) : null;
        let fm = 0, fmAt = null; for (let i = 1; i < rows.length; i++) for (const f of rows[i].faces ?? []) { const p = rows[i - 1].faces?.find((x) => x.k === f.k); if (p && f.op > 0.1 && p.op > 0.1) { const v = Math.max(Math.abs(f.l - p.l), Math.abs(f.r - p.r)); if (v > fm) (fm = v), (fmAt = `${f.k} at ${rows[i].t}`); } }
        rec.faceMove = +fm.toFixed(2); rec.faceMoveAt = fmAt;
        // the plate against the root on the root's own axis in every frame (two writers of one box would part them)
        let pr = 0, prAt = null; for (const r of rows) { const v = Math.max(Math.abs(r.plate[0] - r.root[0]), Math.abs(r.plate[2] - r.root[2])); if (v > pr) (pr = v), (prAt = r.t); } rec.plateOffRoot = +pr.toFixed(2); rec.plateOffRootAt = prAt;
    }
    return rec;
};
const say = (cell, variant, w, r) => console.log(`${cell} ${engine} ${variant} ${w}: ${r.phase}: ${r.frames} frames (${r.morphFrames} travelling: data-morphing on ${r.marked.morph}, data-rail-resize on ${r.marked.resize}, alone on ${r.marked.resizeOnly}); the plate's largest one-frame move l ${r.steps.l.m} t ${r.steps.t.m} r ${r.steps.r.m} b ${r.steps.b.m} against its travel l ${r.travel.l} t ${r.travel.t} r ${r.travel.r} b ${r.travel.b}${r.stepped.length ? ` -> STEPS on ${r.stepped.join(",")}` : ""}; at rest the plate off the root ${r.restAgainstRoot.join("/")}; root reads on ${r.readFrames} travel frames (most ${r.readsMax}); a scale on ${r.scaledFrames} frames${r.titleMove != null ? `; the title moved ${r.titleMove} px, a shown face ${r.faceMove} px (${r.faceMoveAt ?? "-"}), the plate off the root's inline edges ${r.plateOffRoot} px at ${r.plateOffRootAt}` : ""}${r.loopErrors != null ? `; loop errors ${r.loopErrors}` : ""}`);
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${WK}/pw_run.sh` } : {});
out.renderer = engine === "chromium" ? (b.__renderer14 || "unread") : `WebKit ${WK}`;
try {
    if (ONLY.includes("home")) for (const ride of ["1", "0"]) for (const w of [900, 1024]) {
        const c = await b.newContext({ viewport: { width: w, height: 800 } }); await c.addInitScript(INIT, "w-ahome12");
        try {
            const p = await c.newPage(); const id = "w-ahome12";
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${id}&homeride=${ride}`); await p.waitForSelector(`[data-testid=${id}]`, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(w - 10, 700); await sleep(900);
            const cr = await p.locator(`[data-testid=${id}-crest]`).boundingBox();
            let fP = p.evaluate(FR, [id, 1100, false]); await sleep(20); await p.mouse.move(cr.x + cr.width / 2, cr.y + cr.height / 2); const r1 = judge("bloom (a hover on the crest)", await fP);
            await sleep(400);
            fP = p.evaluate(FR, [id, 1100, false]); await sleep(20); await p.mouse.click(w - 10, 700); const r2 = judge("fold (a press outside)", await fP);
            for (const r of [r1, r2]) { out.rows.push({ cell: "home", ride, w, ...r }); say("home", `ride ${ride === "1" ? "in" : "out"}`, w, r); }
        } finally { await c.close(); }
    }
    if (ONLY.includes("rows")) for (const rz of ["1", "0"]) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); await c.addInitScript(INIT, "w-arows12");
        try {
            const p = await c.newPage(); const id = "w-arows12";
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${id}&resize=${rz}`); await p.waitForSelector(`[data-testid=${id}]`, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await sleep(600);
            const cr = await p.locator(`[data-testid=${id}-crest]`).boundingBox(); await p.mouse.move(cr.x + cr.width / 2, cr.y + cr.height / 2); await sleep(1200);
            const open = await p.evaluate((i) => document.querySelector(`[data-testid=${i}]`).classList.contains("expanded"), id);
            let fP = p.evaluate(FR, [id, 900, false]); await sleep(20); await p.evaluate(() => window.__railRow(1)); const r1 = judge("a row arrives", await fP);
            await sleep(300);
            fP = p.evaluate(FR, [id, 900, false]); await sleep(20); await p.evaluate(() => window.__railRow(-1)); const r2 = judge("a row leaves", await fP);
            for (const r of [r1, r2]) { out.rows.push({ cell: "rows", resize: rz, open, ...r }); say("rows", `useRailResize ${rz === "1" ? "in" : "out"}${open ? "" : " (NOT OPEN)"}`, 1440, r); }
        } finally { await c.close(); }
    }
    if (ONLY.includes("gregg")) for (const br of ["1", "0"]) for (const w of [1440, 390]) {
        const coarse = w === 390;
        const c = await b.newContext({ viewport: { width: w, height: coarse ? 844 : 900 }, reducedMotion: "reduce", ...(coarse ? { hasTouch: true, ...(engine === "chromium" ? { isMobile: true } : {}) } : {}) }); await c.addInitScript(INIT, "w-greggfig");
        try {
            const p = await c.newPage(); const id = "w-greggfig";
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=${id}&branch=${br}`); await p.waitForSelector(`[data-testid=${id}]`, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(4, 600).catch(() => {}); await sleep(800);
            const f = await p.locator(`[data-testid=${id}-face]`).boundingBox();
            const perr = []; p.on("pageerror", (e) => perr.push(e.message.slice(0, 120)));
            const le = () => p.evaluate(() => window.__loopErr ?? 0);
            let e0 = await le(); let fP = p.evaluate(FR, [id, 700, true]); await sleep(20); if (coarse) await p.touchscreen.tap(f.x + f.width / 2, f.y + f.height / 2); else await p.mouse.click(f.x + f.width / 2, f.y + f.height / 2); const r1 = judge("open (a press on the face)", await fP, { gregg: true }); r1.loopErrors = (await le()) - e0;
            await sleep(400);
            e0 = await le(); fP = p.evaluate(FR, [id, 700, true]); await sleep(20); if (coarse) await p.touchscreen.tap(8, 600); else await p.mouse.click(8, 600); const r2 = judge("fold (a press outside)", await fP, { gregg: true }); r2.loopErrors = (await le()) - e0; r2.pageErrors = perr.length;
            for (const r of [r1, r2]) { out.rows.push({ cell: "gregg", branch: br, w, ...r }); say("gregg", `branch ${br === "1" ? "in" : "out"}, Reduce Motion`, w, r); }
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(new URL(`../../logs/m14/rails-${tag}.${engine}${engine === "webkit" && WK !== "2287" ? "-" + WK : ""}.json`, import.meta.url), JSON.stringify(out)); }
