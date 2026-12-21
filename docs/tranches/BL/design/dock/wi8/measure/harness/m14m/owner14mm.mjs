// owner14mm.mjs: MEASURE-14 part M, m14/owner14m.mjs with q21 read at the build's own dark step (`build`: no rule written,
// 5 % since S3) beside the thirteenth's 10 %, for question 21's notice (RU-413 as amended R13-4). Nothing else changed;
// the strips' labels are the composer's (m14m/strips14mm.py), each naming its frame. Its header follows.
// owner14m.mjs: MEASURE-14 (part H.1 builds it for M's strips; RU-381 as amended M13-10, RU-416). m13m/owner13m.mjs with
// Chromium launched through m14/gpu.cjs (the headless shell with the GPU and ANGLE flags, the renderer string read), and
// every frame's record carrying the renderer and the in-frame blur figure (m14/blur14.mjs), taken in the same page and
// state right after the frame is shot, so m14/strips14m.py refuses a Chromium frame that drew no blur. Nothing else changed.
// owner13m.mjs: MEASURE-13 part M, m13/owner13.mjs on the one build with four changes and nothing else: the label `m13`
// is this build (its frames are the built cures, named "this build", never "the prototype"); q29 on `m13` shoots B with
// atlas's header beside (A is shot on the s13-b plant's build with `--label build`, as today); q21 reads 10, 8 and 7 %;
// (MEASURE-13's Chromium had no GPU flags; MEASURE-14's has them, RU-381.)
// owner13.mjs <port> <out-dir> [--engine chromium|webkit] [--only set,...] [--label build|proto]: MEASURE-13 part H.4,
// the frames for the strips that go to the owner before S (ORCH-LINES-12 item 6; RU-356 R3, RU-359 R6 and R4, RU-330,
// RU-368). `build` is the twelfth tip's build (dist-tip, 01bbb68e7); `proto` is the same source with m13/plant13.py's
// proto13 (RU-353's edge at H.3's shares, RU-342's relay on the control floor, RU-356's B; dist-h13). Every label is
// written from the frame it names: its pixels, its boxes and its computed styles. One browser, a context per cell,
// closed in finally. m12/owner12.mjs's helpers (cell, crop, openDock, fillsOf), unchanged. Sets:
//   q29       question 29 (RU-356 R3): the bare row (`w-atlas`: a title, a legend and the dock at the row's end),
//             folded, open, 1 s after the pointer leaves and folded by a press outside, light and dark. On `build` it
//             is A (as today) and atlas's lift is shot beside it (`w-films`, production's header); on `proto` it is
//             B. Every frame of the open and the fold is read: the legend's and the title's edges (B's witness:
//             nothing beside the dock moves, 0 ± 0.5 px), the plate's box, the cover of the legend by the plate, and
//             the root's and the plate's computed box-shadow lists (R2: the same in every frame). `proto` also reads
//             B on the films row with atlas's lift out (`&lift=none`) and in (`&lift=full`, where B must not act).
//   q23       question 23 (RU-359 R6, RU-372): the pointer on the seat beside the current one, on nav, the action row,
//             canvas tools and dials on the warm field and nav on the white grid page; light at 6.5 % (the default)
//             and 5 %, dark at 5 % (the default); each label the hover against the current fill and the dock (the
//             grid frame by the median colour of each button, RU-305), and the current edge's 5th percentile against
//             the dock and against the hovered neighbour (RU-353 M17, m13/edgeread13.mjs).
//   q23zpair  RU-317 as restated: Layers hovered beside the current Grid on canvas tools, light at 6.5 % and 5 %,
//             dark at 5 %, cropped to the two buttons; the same readings, and each button's corner.
//   q24       question 24 (VEHICLES 6, RU-359 R4): the grid and the pencil, each hovered and current, enlarged, light
//             and dark, each label the button's corner (the relay) and the icon's share of the button; and the
//             current Grid beside a hovered Layers with 11.4.0's card corner (`--radius-card: 10px` set on the
//             page), where the relay gives 6 px.
//   q21       question 21 (RU-330, RU-368): nav (Reports current) on the warm field and on the dark grid page, and
//             dials (5Y and Lin) on the warm field, dark, at the build's 10 % and at RU-368's 8 %; each current
//             seat's words by both readers on the same frame (m12/fivey12.mjs's ink reader and the labeller), the
//             highlight against the dock, and the edge.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { MARK, EDGE_READ, WORDS_READ } from "../m13/edgeread13.mjs";
import { blurFigure, rendererOf } from "./blur14m.mjs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const [port, out] = a;
const engine = val("--engine", "chromium");
const ONLY = val("--only", null);
const LABEL = val("--label", "proto");
const want = (k) => !ONLY || ONLY.split(",").includes(k);
mkdirSync(out, { recursive: true });
const meta = [];
let curPage = null;
const schemeOf = (p) => p.evaluate(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
const postureOf = (p, sel) => p.evaluate((s) => { const d = document.querySelector(s); return d ? (d.classList.contains("collapsed") ? "folded" : d.classList.contains("expanded") ? "open" : "rest") : null; }, sel);
const push = async (m) => { m.scheme = curPage ? await schemeOf(curPage).catch(() => null) : null; if (m.dock && curPage) m.posture = await postureOf(curPage, m.dock).catch(() => null); m.renderer = rendererOf(browser, engine); if (curPage) { const bf = await blurFigure(curPage, { sel: m.dock || ".glass-dock" }).catch((e) => ({ figure: null, ok: false, why: String(e).slice(0, 80) })); m.blur = bf.figure; m.blurOk = engine === "chromium" ? bf.ok : null; } meta.push(m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let browser;
async function cell({ w, scheme, url, css }, fn) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, deviceScaleFactor: 2, colorScheme: scheme });
    if (css) await ctx.addInitScript((c) => addEventListener("DOMContentLoaded", () => { const st = document.createElement("style"); st.textContent = c; document.head.appendChild(st); }), css);
    try {
        const p = await ctx.newPage();
        curPage = p;
        await p.goto(`http://127.0.0.1:${port}/${url}${scheme === "dark" ? "&scheme=dark" : ""}`);
        await p.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 }).catch(() => {});
        if (scheme === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
        await sleep(2200);
        return await fn(p);
    } finally {
        await ctx.close();
    }
}
const crop = async (p, sel, file, pad = 24) => {
    const b = await p.locator(sel).first().boundingBox();
    const st = await p.evaluate(() => { const s = document.querySelector("[data-testid=comp-stage]") ?? document.querySelector("[data-testid=wi8-stage]"); const r = s?.getBoundingClientRect(); return r ? [r.left, r.top, r.right, r.bottom] : null; });
    const vp = p.viewportSize();
    const lim = st ? [Math.max(0, st[0]), Math.max(0, st[1]), Math.min(vp.width, st[2]), Math.min(vp.height, st[3])] : [0, 0, vp.width, vp.height];
    const x0 = Math.max(lim[0], b.x - pad), y0 = Math.max(lim[1], b.y - pad), x1 = Math.min(lim[2], b.x + b.width + pad), y1 = Math.min(lim[3], b.y + b.height + pad);
    await p.screenshot({ path: file, clip: { x: x0, y: y0, width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0) } });
};
const isOpen = (p, sel) => p.evaluate((s) => document.querySelector(s)?.classList.contains("expanded") ?? false, sel);
const openDock = async (p, sel) => {
    if (await isOpen(p, sel)) return true;
    const face = p.locator(`${sel} .dock-layer--summary`).first();
    const b = (await face.count()) ? await face.boundingBox() : null;
    if (!b || b.width < 2) return false;
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    await p.mouse.move(b.x - 8, cy); await p.mouse.move(cx, cy, { steps: 3 });
    await sleep(1000);
    if (!(await isOpen(p, sel))) { await p.mouse.click(cx, cy); await sleep(900); }
    return isOpen(p, sel);
};
// owner12's fillsOf: a seat's fill (its box's modal colour, its ink masked) against another's and the ring outside it
const fillsOf = async (p, aSel, bSel) => {
    const shot = (await p.screenshot({ type: "png" })).toString("base64");
    return p.evaluate(async ({ shot, aSel, bSel }) => {
        const bin = Uint8Array.from(atob(shot), (c) => c.charCodeAt(0));
        const bmp = await createImageBitmap(new Blob([bin], { type: "image/png" }));
        const c2 = new OffscreenCanvas(bmp.width, bmp.height); const g = c2.getContext("2d", { willReadFrequently: true }); g.drawImage(bmp, 0, 0);
        const img = g.getImageData(0, 0, bmp.width, bmp.height);
        const sx = bmp.width / innerWidth;
        const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
        const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
        const px = (x, y) => { const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
        const modal = (pts) => { const m = new Map(); for (const q of pts) { const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += q[0]; e[1] += q[1]; e[2] += q[2]; e[3]++; m.set(k, e); } let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]] : null; };
        const med = (pts) => pts.length ? [0, 1, 2].map((i) => { const s = pts.map((q) => q[i]).sort((u, v) => u - v); return s[s.length >> 1]; }) : null;
        const inkOf = (el) => { const oc = new OffscreenCanvas(1, 1).getContext("2d"); oc.fillStyle = getComputedStyle(el).color; oc.fillRect(0, 0, 1, 1); return [...oc.getImageData(0, 0, 1, 1).data].slice(0, 3); };
        const pts = (el) => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el), clip = cs.backgroundClip, n = (k) => parseFloat(cs[k]) || 0; const inC = clip === "content-box", inP = inC || clip === "padding-box"; const r = { left: b.left + (inP ? n("borderLeftWidth") : 0) + (inC ? n("paddingLeft") : 0) + 2, right: b.right - (inP ? n("borderRightWidth") : 0) - (inC ? n("paddingRight") : 0) - 2, top: b.top + (inP ? n("borderTopWidth") : 0) + (inC ? n("paddingTop") : 0) + 2, bottom: b.bottom - (inP ? n("borderBottomWidth") : 0) - (inC ? n("paddingBottom") : 0) - 2 }; const ink = inkOf(el); const o = []; for (let y = Math.ceil(r.top * sx); y < Math.floor(r.bottom * sx); y++) for (let x = Math.ceil(r.left * sx); x < Math.floor(r.right * sx); x++) { const q = px(x, y); if (CR(q, ink) >= 1.6) o.push(q); } return o; };
        const ring = (el) => { const r = el.getBoundingClientRect(); const o = []; for (let y = Math.floor((r.top - 4) * sx); y < Math.ceil((r.bottom + 4) * sx); y++) for (let x = Math.floor((r.left - 4) * sx); x < Math.ceil((r.right + 4) * sx); x++) { const inner = x >= (r.left - 1) * sx && x < (r.right + 1) * sx && y >= (r.top - 1) * sx && y < (r.bottom + 1) * sx; if (!inner && x >= 0 && y >= 0 && x < img.width && y < img.height) o.push(px(x, y)); } return o; };
        const A = document.querySelector(aSel), B = document.querySelector(bSel);
        if (!A || !B) return null;
        const pa = pts(A), pb = pts(B), ga = ring(A), gb = ring(B);
        const fa = modal(pa), fb = modal(pb), rg = modal(ga), rgb = modal(gb);
        const ma = med(pa), mb = med(pb), mg = med(ga);
        return { hover: fa?.map(Math.round), current: fb?.map(Math.round), againstCurrent: fa && fb ? +CR(fa, fb).toFixed(2) : null, againstGround: fa && rg ? +CR(fa, rg).toFixed(2) : null, currentAgainstGround: fb && rgb ? +CR(fb, rgb).toFixed(2) : null, wordsOnCurrent: fb ? +CR(inkOf(B), fb).toFixed(2) : null, medAgainstCurrent: ma && mb ? +CR(ma, mb).toFixed(2) : null, medAgainstGround: ma && mg ? +CR(ma, mg).toFixed(2) : null };
    }, { shot, aSel, bSel });
};
const edgeOf = async (p, nbSel) => { const who = await p.evaluate(MARK, nbSel ?? null); if (!who) return null; const r = await p.evaluate(EDGE_READ, { b64: (await p.screenshot({ type: "png" })).toString("base64") }); return { ...who, ...r }; };
const cornerOf = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1), corner: +parseFloat(getComputedStyle(e).borderTopLeftRadius).toFixed(2) }; }, sel);
const DOCK = "[data-story-stage] .glass-dock";
const stepCss = (light, dark) => `html:not(.dark) .glass-dock { --dock-hover-step: ${light}%; } html.dark .glass-dock { --dock-hover-step: ${dark}%; }`;
const who = "this build";
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "chromium" ? {} : { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) });
    let k = 0;
    if (want("q29")) {
        const rows = (LABEL === "proto" || LABEL === "m13")
            ? [["w-atlas", "?c=dock-wi8&cell=w-atlas", "w-atlas-row", "w-atlas-legend", "w-atlas-title", "B, this build: a dock left in the row, opening over it"],
               ["w-films", "?c=dock-wi8&cell=w-films&lift=none", "w-films-row", "w-films-key", null, "B on atlas's header with its lift taken out"],
               ["w-films", "?c=dock-wi8&cell=w-films", "w-films-row", "w-films-key", null, "atlas's header with its lift, this build (B does not act)"]]
            : [["w-atlas", "?c=dock-wi8&cell=w-atlas", "w-atlas-row", "w-atlas-legend", "w-atlas-title", "A, as today: a dock left in the row"],
               ["w-films", "?c=dock-wi8&cell=w-films", "w-films-row", "w-films-key", null, "atlas's header as production builds it, its dock lifting out of the row"]];
        for (const [id, url, row, nb, title, what] of rows) for (const scheme of ["light", "dark"]) await cell({ w: 1440, scheme, url }, async (p) => {
            const D = `[data-testid=${id}]`;
            const read = () => p.evaluate(({ D, nb, title }) => { const e = document.querySelector(D); const pl = e.querySelector(":scope > .dock-plate") ?? e; const d = pl.getBoundingClientRect(); const l = document.querySelector(`[data-testid=${nb}]`).getBoundingClientRect(); const t = title ? document.querySelector(`[data-testid=${title}]`).getBoundingClientRect() : null; const cov = Math.round(Math.max(0, Math.min(d.right, l.right) - Math.max(d.left, l.left)) * Math.max(0, Math.min(d.bottom, l.bottom) - Math.max(d.top, l.top))); return { plate: [d.left, d.top, d.right, d.bottom].map((v) => +v.toFixed(2)), legend: [+l.left.toFixed(2), +l.right.toFixed(2)], title: t ? +t.left.toFixed(2) : null, cov, over: e.dataset.dockOver ?? null, rootShadow: getComputedStyle(e).boxShadow, plateShadow: getComputedStyle(pl).boxShadow }; }, { D, nb, title });
            // The painted state. A frame paints only after its ResizeObservers run, and B writes its margin in one,
            // so a read forced between a task that resized the dock and the next rendering reads a layout that never
            // paints. Rows are read (1) in a ResizeObserver on the root created here, after the dock's own (observers
            // run in the order they were made), so its read is the layout that paints with that resize, and (2) in a
            // task posted from each frame's requestAnimationFrame; a (2) row whose root width differs from the last
            // width (1) delivered is a resize no rendering has run yet, marked stale and left out of the judge.
            const rec = (ms) => p.evaluate(({ D, nb, title, ms }) => new Promise((res) => { const rows = [], t0 = performance.now(); window.__h13on = false; let roW = null; const e = document.querySelector(D); const snap = (src) => { const pl = e.querySelector(":scope > .dock-plate") ?? e; const d = pl.getBoundingClientRect(); const w = e.getBoundingClientRect().width; const l = document.querySelector(`[data-testid=${nb}]`).getBoundingClientRect(); const t = title ? document.querySelector(`[data-testid=${title}]`).getBoundingClientRect().left : null; return { t: +(performance.now() - t0).toFixed(1), src, w: +w.toFixed(2), legend: [+l.left.toFixed(2), +l.right.toFixed(2)], title: t === null ? null : +t.toFixed(2), plate: [+d.left.toFixed(2), +d.right.toFixed(2)], morph: e.hasAttribute("data-morphing"), shadow: getComputedStyle(e).boxShadow + " | " + getComputedStyle(pl).boxShadow }; }; const ro = new ResizeObserver(() => { const r = snap("ro"); roW = r.w; rows.push(r); }); ro.observe(e); const tick = () => { window.__h13on = true; const r = snap("frame"); r.stale = roW !== null && Math.abs(r.w - roW) > 0.01; rows.push(r); if (performance.now() - t0 < ms) requestAnimationFrame(frame); else { ro.disconnect(); res(rows); } }; const frame = () => { const ch = new MessageChannel(); ch.port1.onmessage = tick; ch.port2.postMessage(0); }; requestAnimationFrame(frame); }), { D, nb, title, ms });
            const started = () => p.waitForFunction(() => window.__h13on === true, null, { timeout: 2000 });
            const moves = (all) => { const rows = all.filter((r) => !r.stale); let fr = 0, big = 0; for (let i = 1; i < rows.length; i++) { const dl = Math.max(Math.abs(rows[i].legend[0] - rows[i - 1].legend[0]), Math.abs(rows[i].legend[1] - rows[i - 1].legend[1]), rows[i].title === null ? 0 : Math.abs(rows[i].title - rows[i - 1].title)); if (dl > 0.01) { fr++; big = Math.max(big, dl); } } const span = Math.max(...rows.map((r) => Math.abs(r.legend[0] - rows[0].legend[0]))); return { frames: fr, largest: +big.toFixed(2), span: +span.toFixed(2), shadows: [...new Set(rows.map((r) => r.shadow))].length, stale: all.length - rows.length }; };
            await p.mouse.move(2, 880); await sleep(500);
            const shot = async (moment, wanted, extra = {}) => { const f = `${out}/q29.${LABEL}.${engine}.${k++}.png`; const r = await read(); await crop(p, `[data-testid=${row}]`, f, 16); await push({ set: "q29", file: f, dock: D, row: id, url, what, wanted, moment, read: r, ...extra, label: `${what}, ${moment}; ${scheme}` }); return r; };
            const r0 = await shot("folded", "folded");
            const ro = rec(1500); await started();
            await openDock(p, D);
            const fo = await ro; const mo = moves(fo); meta.push({ set: "q29frames", row: id, url, scheme, phase: "open", label: LABEL, ...mo, rows: fo });
            await sleep(200);
            const r1 = await shot(`open: beside it the row moves ${mo.frames ? `${mo.span} px (${mo.frames === 1 ? "all in one frame" : `over ${mo.frames} frames, ${mo.largest} px in the largest`})` : "0 px in every frame"}; ${r1cov(await read())}`, "open", { open: mo });
            await p.mouse.move(700, 880, { steps: 3 }); await sleep(1000);
            await shot("1 s after the pointer leaves", (await isOpen(p, D)) ? "open" : "folded");
            if (!(await isOpen(p, D))) await openDock(p, D);
            { const b = await p.locator(D).first().boundingBox(); if (b) { await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(500); } }
            if (await isOpen(p, D)) {
                const rf = rec(1500); await started();
                await p.mouse.click(700, 880);
                const ff = await rf; const mf = moves(ff); meta.push({ set: "q29frames", row: id, url, scheme, phase: "fold", label: LABEL, ...mf, rows: ff });
                await sleep(300);
                await shot(`folded again by a press outside: the row moves ${mf.frames ? `${mf.span} px (${mf.frames === 1 ? "all in one frame" : `over ${mf.frames} frames`})` : "0 px in every frame"}`, "folded", { fold: mf });
            }
        });
    }
    function r1cov(r) { return r.cov ? `the open plate covers ${r.cov} px² of the legend` : "the plate covers none of the legend"; }
    k = 0;
    if (want("q23") && (LABEL === "proto" || LABEL === "m13")) {
        const SETS = [["light", 6.5, "6.5 %, the default in light"], ["light", 5, "5 %"], ["dark", 5, "5 %, the default in dark"]];
        for (const [scheme, pct, name] of SETS) for (const [page, gr] of [["nav", "field"], ["action-row", "field"], ["canvas-tools", "field"], ["dials", "field"], ["nav", "grid"]]) {
            const file = `${out}/q23.${LABEL}.${engine}.${k++}.png`;
            await cell({ w: 1440, scheme, url: `?c=dock-comp&page=${page}&ground=${gr}`, css: stepCss(pct, pct) }, async (p) => {
                await openDock(p, DOCK);
                if (page === "canvas-tools") { await p.evaluate(() => { const b = document.querySelector("[data-story-stage] .glass-dock [aria-label=Draw][aria-pressed=true]"); if (b) b.click(); }); await sleep(500); }
                const hb = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const seats = [...d.querySelectorAll(".dock-tab-button, .dock-icon-button, .segmented-tab, [role='tab']")].filter((e) => e.getBoundingClientRect().width > 0); const isCur = (e) => e.matches("[aria-current='page'], [aria-current='true'], [aria-pressed='true'], [aria-selected='true'], [data-active]:not([data-active='false'])"); const i = seats.findIndex(isCur); const cur = seats[i]; const other = [seats[i + 1], seats[i - 1]].find((e) => e && !isCur(e)); if (!cur || !other) return null; other.setAttribute("data-owner-hover", ""); cur.setAttribute("data-owner-current", ""); const r = other.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, cur: (cur.getAttribute("aria-label") || cur.textContent).trim().slice(0, 16), hov: (other.getAttribute("aria-label") || other.textContent).trim().slice(0, 16) }; });
                if (!hb) { await push({ set: "q23", page, pct, label: `${page}: no current seat with a resting seat beside it` }); return; }
                await p.mouse.move(hb.x, hb.y - 40); await p.mouse.move(hb.x, hb.y, { steps: 3 }); await sleep(700);
                const r = await fillsOf(p, "[data-owner-hover]", "[data-owner-current]");
                const e = await edgeOf(p, "[data-owner-hover]");
                await crop(p, DOCK, file);
                const hc = gr === "grid" ? r?.medAgainstCurrent : r?.againstCurrent, hg = gr === "grid" ? r?.medAgainstGround : r?.againstGround;
                await push({ set: "q23", file, dock: DOCK, wanted: "open", pct, page, ground: gr, readings: r, edge: e, label: `${page}${gr === "grid" ? " on the white grid page" : ""}: the pointer on ${hb.hov}, ${hb.cur} current. Hover at ${name}: ${hc ?? "?"}:1 from the current highlight${gr === "grid" ? " (by the middle colour of each button)" : ""} and ${hg ?? "?"}:1 from the dock. ${e ? `The current one's edge: ${e.vsDock5}:1 against the dock, ${e.vsHover5 ?? "?"}:1 against the hovered button` : `${hb.cur} is a toggle pressed with aria-pressed alone, which takes no edge`}; ${scheme}` });
            });
        }
    }
    k = 0;
    if (want("q23zpair") && (LABEL === "proto" || LABEL === "m13")) {
        for (const [scheme, pct, name] of [["light", 6.5, "6.5 % (the default in light)"], ["light", 5, "5 %"], ["dark", 5, "5 % (the default in dark)"]]) {
            const file = `${out}/q23zpair.${LABEL}.${engine}.${k++}.png`;
            await cell({ w: 1440, scheme, url: `?c=dock-comp&page=canvas-tools&ground=field`, css: stepCss(pct, pct) }, async (p) => {
                await openDock(p, DOCK);
                await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const w = d.querySelector("[aria-label=Draw][aria-pressed=true]"); if (w) w.click(); const g = d.querySelector("[aria-label=Grid]"); if (g && g.getAttribute("aria-pressed") !== "true") g.click(); });
                await sleep(500);
                await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); d.querySelector("[aria-label=Grid]")?.setAttribute("data-owner-current", ""); d.querySelector("[aria-label=Layers]")?.setAttribute("data-owner-hover", ""); });
                const b = await p.locator("[data-story-stage] .glass-dock [aria-label=Layers]").first().boundingBox();
                if (!b) { await push({ set: "q23zpair", pct, label: "no Layers seat on canvas tools" }); return; }
                await p.mouse.move(b.x + b.width / 2, b.y - 40); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(700);
                const r = await fillsOf(p, "[data-owner-hover]", "[data-owner-current]");
                const e = await edgeOf(p, "[data-owner-hover]");
                const c = await cornerOf(p, "[data-owner-current]");
                const box = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const rs = ["Layers", "Grid"].map((l) => d.querySelector(`[aria-label=${l}]`)?.getBoundingClientRect()).filter(Boolean); const l = Math.min(...rs.map((q) => q.left)), t = Math.min(...rs.map((q) => q.top)), rr = Math.max(...rs.map((q) => q.right)), bb = Math.max(...rs.map((q) => q.bottom)); return { x: l - 8, y: t - 8, width: rr - l + 16, height: bb - t + 16 }; });
                await p.screenshot({ path: file, clip: box });
                await push({ set: "q23zpair", file, dock: DOCK, wanted: "open", pct, readings: r, edge: e, corner: c, label: `Layers hovered beside Grid, the current tool, the hover at ${name}: ${r?.againstCurrent ?? "?"}:1 from the current highlight, ${r?.againstGround ?? "?"}:1 from the dock. Grid's edge: ${e?.vsDock5 ?? "?"}:1 against the dock, ${e?.vsHover5 ?? "?"}:1 against the hovered Layers. Each button a ${c?.w ?? "?"} px square with a ${c?.corner ?? "?"} px corner; ${scheme}` });
            });
        }
    }
    k = 0;
    if (want("q24") && (LABEL === "proto" || LABEL === "m13")) {
        for (const scheme of ["light", "dark"]) for (const seat of ["Grid", "Draw"]) for (const state of ["hovered", "current"]) {
            const file = `${out}/q24.${LABEL}.${engine}.${k++}.png`;
            await cell({ w: 1440, scheme, url: `?c=dock-comp&page=canvas-tools&ground=field` }, async (p) => {
                await openDock(p, DOCK);
                await p.evaluate(([s, st]) => { const d = document.querySelector("[data-story-stage] .glass-dock"); const g = d.querySelector("[aria-label=Grid]"), w = d.querySelector("[aria-label=Draw]"); const on = (e) => e?.getAttribute("aria-pressed") === "true" || e?.matches("[data-active]"); if (st === "current") { if (s === "Grid" && on(w)) w.click(); if (s === "Grid" && !on(g)) g.click(); if (s === "Draw" && on(g)) g.click(); if (s === "Draw" && !on(w)) w.click(); } else { if (on(g)) g.click(); if (on(w)) w.click(); } }, [seat, state]);
                await sleep(500);
                const sel = `[data-story-stage] .glass-dock [aria-label=${seat}]`;
                const b = await p.locator(sel).first().boundingBox();
                if (state === "hovered" && b) { await p.mouse.move(b.x + b.width / 2, b.y - 40); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(700); }
                else await p.mouse.move(4, 4);
                await sleep(300);
                const c = await cornerOf(p, sel);
                const g = await p.evaluate((s) => { const e = document.querySelector(s); const sv = e?.querySelector(":scope > svg")?.getBoundingClientRect(); const r = e.getBoundingClientRect(); return sv ? +(sv.width / r.width).toFixed(2) : null; }, sel);
                await crop(p, sel, file, 6);
                await push({ set: "q24", file, dock: DOCK, wanted: "open", seat, state, corner: c, glyph: g, label: `${seat === "Draw" ? "the pencil" : "the grid"} ${state}, enlarged: a ${c?.w ?? "?"} px button with a ${c?.corner ?? "?"} px corner, its icon ${g ?? "?"} of it${state === "current" ? ", the current one carrying its edge" : ""}; ${scheme}` });
            });
        }
        for (const scheme of ["light", "dark"]) {
            const file = `${out}/q24.${LABEL}.${engine}.${k++}.png`;
            await cell({ w: 1440, scheme, url: `?c=dock-comp&page=canvas-tools&ground=field`, css: ":root, .glass-dock { --radius-card: 10px; }" }, async (p) => {
                await openDock(p, DOCK);
                await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const w = d.querySelector("[aria-label=Draw][aria-pressed=true]"); if (w) w.click(); const g = d.querySelector("[aria-label=Grid]"); if (g && g.getAttribute("aria-pressed") !== "true") g.click(); });
                await sleep(500);
                const b = await p.locator("[data-story-stage] .glass-dock [aria-label=Layers]").first().boundingBox();
                await p.mouse.move(b.x + b.width / 2, b.y - 40); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(700);
                const c = await cornerOf(p, "[data-story-stage] .glass-dock [aria-label=Grid]");
                const dc = await p.evaluate(() => +parseFloat(getComputedStyle(document.querySelector("[data-story-stage] .glass-dock")).borderTopLeftRadius).toFixed(1));
                const box = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const rs = ["Layers", "Grid"].map((l) => d.querySelector(`[aria-label=${l}]`)?.getBoundingClientRect()).filter(Boolean); const l = Math.min(...rs.map((q) => q.left)), t = Math.min(...rs.map((q) => q.top)), rr = Math.max(...rs.map((q) => q.right)), bb = Math.max(...rs.map((q) => q.bottom)); return { x: l - 8, y: t - 8, width: rr - l + 16, height: bb - t + 16 }; });
                await p.screenshot({ path: file, clip: box });
                await push({ set: "q24", file, dock: DOCK, wanted: "open", tokens1140: true, corner: c, label: `with 11.4.0's card corner (10 px, set on the page): the dock rests at ${dc} px and each button takes ${c?.corner ?? "?"} px, the 6 px control corner; Grid current beside a hovered Layers; ${scheme}` });
            });
        }
    }
    k = 0;
    if (want("q21") && (LABEL === "proto" || LABEL === "m13")) {
        for (const step of ["build", 10]) for (const [page, ground, gname] of [["nav", "field", "the warm figure page"], ["nav", "grid", "the dark grid page"], ["dials", "field", "the warm figure page"]]) {
            const css = step === "build" ? null : `html.dark .glass-dock { --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${step}%, transparent); }`;
            await cell({ w: 1440, scheme: "dark", url: `?c=dock-comp&page=${page}&ground=${ground}`, css }, async (p) => {
                await p.mouse.move(2, 880); await sleep(600);
                const w = await p.evaluate(WORDS_READ, { b64: (await p.screenshot({ type: "png" })).toString("base64") });
                const curFill = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const c = d.querySelector("[aria-current]:not([aria-current=false]), [aria-pressed='true'], [aria-selected='true']"); c?.setAttribute("data-owner-current", ""); const o = [...d.querySelectorAll("button, [role=tab]")].find((b) => b !== c && !b.contains(c) && !c?.contains(b) && b.getBoundingClientRect().width > 8); o?.setAttribute("data-owner-hover", ""); return !!c; });
                const r = curFill ? await fillsOf(p, "[data-owner-hover]", "[data-owner-current]") : null;
                const e = await edgeOf(p, null);
                const f = `${out}/q21.${LABEL}.${engine}.${k++}.png`; await crop(p, DOCK, f);
                const names = w.label.map((s) => ({ s, ink: Math.min(...w.ink.filter((x) => s.name && x.text && s.name.toLowerCase().includes(x.text.toLowerCase().slice(0, 4))).map((x) => x.cr), Infinity) })).filter((q) => Number.isFinite(q.ink)).map(({ s, ink }) => `${s.name} ${s.wordsOnCurrent?.toFixed(2) ?? "?"} by the labeller and ${ink.toFixed(2)} by the ink reader`);
                await push({ set: "q21", file: f, dock: DOCK, wanted: "open", step, page, ground, words: w, readings: r, edge: e, label: `${who}, dark, on ${gname}, the current highlight at ${step} %${step === 10 ? " (as built)" : step === 8 ? " (question 21's default)" : " (question 21's fallback)"}: the current words read ${names.join("; ")} (4.5:1 is the floor for words), on the same frame; the highlight stands ${r?.currentAgainstGround ?? "?"}:1 off the dock, and the current one's edge ${e?.vsDock5 ?? "?"}:1; dark` });
            });
        }
    }
} finally {
    if (browser) await browser.close();
    const f = `${out}/owner13.${LABEL}.${engine}.json`;
    let prev = []; try { prev = JSON.parse(readFileSync(f, "utf8")); } catch {}
    const keep = ONLY ? prev.filter((m) => !ONLY.split(",").includes(m.set === "q29frames" ? "q29" : m.set)) : [];
    writeFileSync(f, JSON.stringify([...keep, ...meta], null, 1));
    console.log(`owner13 frames ${engine} ${LABEL}: ${meta.length}`);
}
