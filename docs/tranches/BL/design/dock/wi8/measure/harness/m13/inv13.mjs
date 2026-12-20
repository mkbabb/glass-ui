// inv13.mjs <chromium|webkit> <label=wdist-dir,...> <out.json> --only g10f,start,capcorner [--plate2]: MEASURE-13 part H,
// m12/inv12.mjs with three cells added and its own left as they were:
//   g10f      RU-329 as amended M6 (G-10 in both engines): g10's frozen frames, each judged against a rest reference
//             shot in the SAME page under the same freeze: after the frame is shot the page is let go, the act runs to
//             its rest (900 ms), and the page is frozen again at once and shot, so the live backdrop and the compositor
//             are in the same state for the frame and its reference. g10's own reference (a still page in another
//             context) is printed beside. Bound 1.02.
//   start     RU-329 (the open's late start): Reduce Motion, 1440 fine, static and live, opened by a hover and folded by
//             a press outside, every frame: the posture flip (the root's `expanded` class changes) and the outline's
//             first frame off its rest (0.5 px). Clause: the ease starts within two frame intervals of the flip, and
//             lands (every edge within 0.5 px of its rest) within 150 ms plus one frame interval of it.
//   capcorner RU-324 (CAPSULE-RADIUS): each plate (the dock's and the capsule's) per frame of a fold and an open, its used
//             outer corners (clamped to half its own cross) against the dock shape's corner in that frame, the source's
//             `--_dock-capsule-lead` read through a probe inside the root (the capsule's seam corners are not outer); shape pill, rounded and card,
//             with and without the invitation's `border-radius: 999px` on `.glass-dock` (`&r999=1`, a page style),
//             1440 fine and 390 coarse; bound 0.5 px on every frame.
// inv12.mjs <chromium|webkit> <label=wdist-dir,...> <out.json> [--only reopen,capsule,g10] [--crops <dir>] [--plate2]:
// MEASURE-12 part H.3 and H.1, the resume. Cells on the invitation-form page (m12/wpage, built by m12/wbuild12.sh),
// served from disk through the context's routes; one browser per run, a new context per cell, closed in finally.
//   reopen   RU-260: the reopened run at its current seat's rest, horizontal and VERTICAL (`orient=v`, the dock at the
//            window's start edge, its block size capped so the run scrolls): twelve pages, page 6 current, 1440 fine
//            and 390 coarse, with a capsule and without (`toggle=run`), the run scrolled to its middle and to its end,
//            folded by collapse() and opened by expand(); 600 ms after the open, the run's offset on its axis against
//            the current seat's rest (centred where the range reaches, else flush), bound 0.5 px. The corner on the
//            three shapes is inv11's `corner` (read in part H); its gate is HELD for the owner's order of 2026-12-15
//            15:35 (ORCH-LINES-11 item 8), and no corner is judged here.
//   capsule  RU-297 (M8): the capsule's two plates against capsule-fission's law, on the carrier as S2 draws it. 1, 2,
//            3 and 6 capsule seats (`capn`), six pages, mounted folded, at 1440 fine (a hover opens, a press outside
//            folds) and 390 coarse (a tap opens, a tap outside folds). The rests: the folded plate's box, the open
//            dock plate's and capsule plate's boxes (K the capsule plate's length, G the gap). Per frame of the open
//            and the fold: the posture coordinate T (`--dock-expand-t` on the root), the dock plate's and the capsule
//            plate's boxes, their computed `scale` and `transform`, the capsule seats' opacity. The law (horizontal,
//            left to right; capsule-fission's lawOf): the silhouette's two ends linear in T between its folded and
//            open rests, the bud r0 + (K - r0) T (r0 the dock plate's own end corner in that frame, at most K), the gap
//            G times min(1, max(0, 1 - (1 - T) / 0.55)); the largest residual of each over the travel's frames, bound
//            0.5 px; and a plate drawn with a `scale` or `transform` on any frame (RU-223's fault, G-12). The first
//            frame of each travel is printed (the bud, the gap and the seats' opacity). With --crops, three frames
//            per cell are cut by freezing the page (m12/row128.mjs's freeze): folded, open, and mid-open at T 0.5.
//            CAPSULE-RADIUS (the capsule plate's corners) is a corner gate and is HELD (ORCH-LINES-11 item 8).
//   g10      RU-278 as amended M8 (G-10's ink inside the overlap): Reduce Motion, 1440 fine, six pages, mounted folded,
//            the site's static backdrop and the live one (`bd=live`, the translucent glass a doubled tint shows through),
//            opened by a hover and folded by a press outside. The overlap of the open and folded outlines (their rest
//            boxes' intersection, inset 3 px off every edge). For each act, the page is frozen at 0, 40, 80 and 120 ms
//            after it (a take each) and shot: the plate's ink inside the overlap is the median colour of that region,
//            judged against the rest plate's (the same region shot at the open rest and at the folded rest) by
//            ink9's ratio, bound 1.02, with the outline's box and the plate's computed backdrop-filter (blur, read in
//            Chromium) printed per frozen frame. The reader's spread on a still plate (five shots of the open rest)
//            is printed beside the bound. --plate2 is the plant (M8): a second plate, a copy of the dock's own (11.2.0's
//            form: a sibling after the plate, styled by the dock's own rules), laid at the outline the act left at full
//            strength for 150 ms of each act.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [eng, labels, outFile] = a;
const ONLY = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["reopen", "capsule", "g10"];
const CROPS = a.includes("--crops") ? a[a.indexOf("--crops") + 1] : null;
const PLATE2 = a.includes("--plate2");
const DIST = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const say = (s) => console.log(s);
if (CROPS) mkdirSync(CROPS, { recursive: true });
const ctxFor = async (b, dist, o = {}) => {
    const c = await b.newContext({ viewport: o.w === 390 ? { width: 390, height: 844 } : { width: o.w ?? 1440, height: 900 }, ...(o.coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}), ...(o.reduce ? { reducedMotion: "reduce" } : {}), ...(o.dpr ? { deviceScaleFactor: o.dpr } : {}) });
    await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
    if (o.freeze) await c.addInitScript(FREEZE);
    if (o.plate2) await c.addInitScript(PLATE2_INIT);
    return c;
};
const open = async (c, q) => { const p = await c.newPage(); await p.goto(`http://w.test/?${q}`); await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await sleep(700); return p; };
const series = (p, fn, ms) => p.evaluate(([src, ms]) => new Promise((res) => { const f = new Function(`return (${src})()`); const rows = [], t0 = performance.now(); const tick = () => { rows.push({ t: +(performance.now() - t0).toFixed(1), ...f() }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); }), [fn.toString(), ms]);
// the freeze (row128.mjs's): rAF held and every animation paused once armed
const FREEZE = () => {
    const raf0 = window.requestAnimationFrame.bind(window); const held = [];
    window.__frozen = false;
    window.requestAnimationFrame = (cb) => { if (window.__frozen) { held.push(cb); return 0; } return raf0(cb); };
    // MEASURE-13 (g10f): let the page go again, the frame callbacks the freeze held run on the next frame
    window.__thaw = () => { window.__frozen = false; for (const cb of held.splice(0)) raf0(cb); for (const an of document.getAnimations()) if (an.playState === "paused") an.play(); };
    window.__armAt = (pred, maxMs) => new Promise((res) => {
        const t0 = performance.now(); const probe = document.createElement("div"); probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none"; document.body.appendChild(probe);
        let flip = 0, done = false; const f = new Function("t", `return (${pred})(t)`);
        const ro = new ResizeObserver(() => { if (done) return; const t = performance.now() - t0; if (f(t) || t >= maxMs) { done = true; ro.disconnect(); window.__frozen = true; for (const an of document.getAnimations()) an.pause(); res(+t.toFixed(1)); } });
        ro.observe(probe); const tick = () => { if (done) return; probe.style.width = (flip ^= 1) ? "2px" : "1px"; raf0(tick); }; raf0(tick);
    });
};
// the second-plate plant (G-10, M8): on each posture change a copy of the dock's plate at the outline it left, at full
// strength, under the dock, for 150 ms on the page's frame clock (so a frozen page keeps it)
const PLATE2_INIT = () => {
    addEventListener("DOMContentLoaded", () => {
        const go = () => {
            const root = window.__root?.querySelector?.(".glass-dock"); if (!root) return requestAnimationFrame(go);
            const plate = root.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)");
            let last = null; let was = root.classList.contains("collapsed");
            const keep = () => { if (!root.hasAttribute("data-morphing")) { const r = plate.getBoundingClientRect(), o = root.getBoundingClientRect(); last = { l: r.left - o.left, t: r.top - o.top, w: r.width, h: r.height, radius: getComputedStyle(plate).borderRadius }; } requestAnimationFrame(keep); }; requestAnimationFrame(keep);
            new MutationObserver(() => {
                const now = root.classList.contains("collapsed"); if (now === was || !last) return; was = now;
                // 11.2.0's copy: a sibling of the dock's own plate, after it (so it paints over the plate and under the
                // content), styled by the dock's own rules, laid at the outline the dock left
                const cp = plate.cloneNode(false); cp.setAttribute("data-plate2", ""); cp.setAttribute("aria-hidden", "true");
                cp.style.cssText = `position:absolute;inset:auto;left:${last.l}px;top:${last.t}px;width:${last.w}px;height:${last.h}px;border-radius:${last.radius};opacity:1;pointer-events:none;transition:none;animation:none`;
                plate.after(cp);
                const t0 = performance.now(); const tick = () => { if (performance.now() - t0 >= 150) cp.remove(); else requestAnimationFrame(tick); }; requestAnimationFrame(tick);
            }).observe(root, { attributes: true, attributeFilter: ["class"] });
        };
        go();
    });
};

async function cellReopen(b, label, dist) {
    for (const orient of ["h", "v"]) for (const nocap of ["", "&toggle=run"]) for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) for (const where of ["middle", "end"]) {
        const c = await ctxFor(b, dist, o);
        try {
            const p = await open(c, `n=12&mount=open&compact=0&cur=6${orient === "v" ? "&orient=v&cap=300" : "&cap=640"}${nocap}`);
            await p.evaluate(() => window.__dock?.keepOpen()); await sleep(1200);
            const geo = await p.evaluate(([w, v]) => { const r = window.__root.querySelector(".glass-dock .dock-run"); if (v) r.scrollTop = w === "end" ? r.scrollHeight : (r.scrollHeight - r.clientHeight) / 2; else r.scrollLeft = w === "end" ? r.scrollWidth : (r.scrollWidth - r.clientWidth) / 2; const d = window.__root.querySelector(".glass-dock"); return { vertical: d.classList.contains("vertical"), max: v ? r.scrollHeight - r.clientHeight : r.scrollWidth - r.clientWidth, pos: v ? r.scrollTop : r.scrollLeft }; }, [where, orient === "v"]);
            await sleep(900);
            await p.evaluate(() => window.__dock.collapse()); await sleep(900);
            const folded = await p.evaluate(() => window.__root.querySelector(".glass-dock").classList.contains("collapsed"));
            await p.evaluate(() => window.__dock.expand()); await sleep(600);
            const reopen = await p.evaluate((v) => { const r = window.__root.querySelector(".glass-dock .dock-run"); const seats = [...r.children].filter((e) => !e.classList.contains("dock-run-mark")); const cur = seats.findIndex((s) => s.matches("[aria-current]:not([aria-current=false])")); const port = r.getBoundingClientRect(); const bx = seats[cur].getBoundingClientRect(); const max = v ? r.scrollHeight - r.clientHeight : r.scrollWidth - r.clientWidth; const off = v ? bx.top + bx.height / 2 - (port.top + port.height / 2) : bx.left + bx.width / 2 - (port.left + port.width / 2); const pos = v ? r.scrollTop : r.scrollLeft; const want = Math.min(Math.max(pos + off, 0), max); return { pos: +pos.toFixed(2), want: +want.toFixed(2), max: +max.toFixed(2), open: r.closest(".glass-dock").classList.contains("expanded") }; }, orient === "v");
            const off = +Math.abs(reopen.pos - reopen.want).toFixed(2);
            const rec = { cell: "reopen", label, orient, capsule: !nocap, ...o, where, geo, folded, reopen, off, ok: geo.max > 1 && folded && reopen.open && off <= 0.5 };
            results.push(rec);
            say(`reopen ${label} ${orient === "v" ? "vertical" : "horizontal"}${nocap ? " no capsule" : ""} ${o.w}${o.coarse ? " coarse" : ""} scrolled to its ${where} (${geo.pos.toFixed?.(1) ?? geo.pos} of ${geo.max}${geo.vertical ? ", vertical" : ""}): folded ${folded}, reopened ${reopen.open} at ${reopen.pos}, its rest ${reopen.want} -> ${geo.max <= 1 ? "the run does not scroll (not read)" : rec.ok ? "rests" : `off by ${off}`}`);
        } finally { await c.close(); }
    }
}

const CAPREAD = () => {
    const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const cp = d.querySelector(".dock-capsule-plate");
    const R = (e) => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +r.right.toFixed(2), +r.top.toFixed(2), +r.bottom.toFixed(2)]; };
    const cs = getComputedStyle(pl), cc = cp ? getComputedStyle(cp) : null;
    const seats = [...d.querySelectorAll(".dock-capsule [data-glass-dock-seat], .dock-capsule button")];
    let sop = 0; for (const s of seats) { let o = 1; for (let n = s; n && n !== document.documentElement; n = n.parentElement) o *= +getComputedStyle(n).opacity; sop = Math.max(sop, o); }
    const shown = !!cp && cc.visibility !== "hidden" && +cc.opacity > 0.01 && cp.getBoundingClientRect().width > 0.5;
    return { T: +(parseFloat(d.style.getPropertyValue("--dock-expand-t")) || (d.classList.contains("expanded") ? 1 : 0)).toFixed(4), morph: d.hasAttribute("data-morphing"), posture: d.classList.contains("collapsed") ? "f" : "o", main: R(pl), cap: cp ? R(cp) : null, capShown: shown, scale: [cs.scale, cc?.scale ?? null], tf: [cs.transform, cc?.transform ?? null], r: Math.min(parseFloat(cs.borderTopLeftRadius) || 0, (pl.getBoundingClientRect().height) / 2), seatOp: +sop.toFixed(3) };
};
async function cellCapsule(b, label, dist) {
    for (const capn of [1, 2, 3, 6]) for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
        const c = await ctxFor(b, dist, { ...o, freeze: false });
        try {
            const p = await open(c, `n=6&mount=closed&compact=0&cur=1&capn=${capn}`);
            await sleep(500);
            const box = async () => p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            const actOpen = async () => { const f = await box(); if (o.coarse) await p.touchscreen.tap(f.x, f.y); else await p.mouse.move(f.x, f.y, { steps: 2 }); };
            const actFold = async () => { if (o.coarse) await p.touchscreen.tap(8, 120); else await p.mouse.click(8, 120); };
            await p.mouse.move(8, 120).catch(() => {});
            const fRest = await p.evaluate(CAPREAD);
            const oP = series(p, CAPREAD, 1100); await sleep(20); await actOpen(); const opening = await oP;
            await sleep(500);
            const oRest = await p.evaluate(CAPREAD);
            const fP = series(p, CAPREAD, 1100); await sleep(20); await actFold(); const folding = await fP;
            const Lc = fRest.main[0], Rc = fRest.main[1], Lo = oRest.main[0], Ro = oRest.capShown && oRest.cap ? Math.max(oRest.cap[1], oRest.main[1]) : oRest.main[1];
            const K = oRest.cap ? oRest.cap[1] - oRest.cap[0] : 0, G = oRest.cap ? oRest.cap[0] - oRest.main[1] : 0;
            const law = (frames) => {
                const e = { L: 0, R: 0, bud: 0, gap: 0, n: 0 };
                for (const f of frames.filter((f) => f.T > 0.001 && f.T < 0.999)) {
                    e.n++;
                    const T = f.T, R = f.capShown && f.cap ? Math.max(f.cap[1], f.main[1]) : f.main[1];
                    const part = Math.min(1, Math.max(0, 1 - (1 - T) / 0.55)); const r0 = Math.min(f.r, K);
                    const got = { L: f.main[0] - (Lc + (Lo - Lc) * T), R: R - (Rc + (Ro - Rc) * T), bud: f.capShown && f.cap ? f.cap[1] - f.cap[0] - (r0 + (K - r0) * T) : 0, gap: f.capShown && f.cap ? f.cap[0] - f.main[1] - G * part : 0 };
                    for (const k of ["L", "R", "bud", "gap"]) if (Math.abs(got[k]) > Math.abs(e[k])) e[k] = +got[k].toFixed(2);
                }
                return e;
            };
            const scaled = (frames) => frames.filter((f) => [...f.scale, ...f.tf].some((v) => v && v !== "none" && v !== "1" && v !== "1 1")).length;
            const first = (frames) => { const f = frames.find((x) => x.T > 0.001 && x.T < 0.999); return f ? { T: f.T, bud: f.capShown && f.cap ? +(f.cap[1] - f.cap[0]).toFixed(2) : null, gap: f.capShown && f.cap ? +(f.cap[0] - f.main[1]).toFixed(2) : null, seatOp: f.seatOp, capShown: f.capShown } : null; };
            const lo = law(opening), lf = law(folding);
            const worst = Math.max(...["L", "R", "bud", "gap"].flatMap((k) => [Math.abs(lo[k]), Math.abs(lf[k])]));
            const rec = { cell: "capsule", label, capn, ...o, rests: { Lc, Rc, Lo, Ro, K: +K.toFixed(2), G: +G.toFixed(2) }, open: { law: lo, scaled: scaled(opening), first: first(opening), frames: opening.length }, fold: { law: lf, scaled: scaled(folding), first: first(folding), frames: folding.length }, worst: +worst.toFixed(2), ok: lo.n > 0 && lf.n > 0 && worst <= 0.5 && !scaled(opening) && !scaled(folding) };
            results.push(rec);
            say(`capsule ${label} capn ${capn} ${o.w}${o.coarse ? " coarse" : ""}: K ${rec.rests.K} G ${rec.rests.G}; open ${lo.n} travel frames, residuals L ${lo.L} R ${lo.R} bud ${lo.bud} gap ${lo.gap}, scaled on ${rec.open.scaled}, first ${JSON.stringify(rec.open.first)}; fold ${lf.n} frames, L ${lf.L} R ${lf.R} bud ${lf.bud} gap ${lf.gap}, scaled on ${rec.fold.scaled}, first ${JSON.stringify(rec.fold.first)}; CAPSULE-RADIUS held (ORCH-LINES-11 item 8) -> ${lo.n === 0 || lf.n === 0 ? "no travel frames read" : rec.ok ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
        if (CROPS) for (const phase of ["folded", "mid", "open"]) {
            const c2 = await ctxFor(b, dist, { ...o, freeze: true, dpr: 2 });
            try {
                const p = await open(c2, `n=6&mount=closed&compact=0&cur=1&capn=${capn}`);
                await sleep(500);
                if (phase !== "folded") {
                    const f = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
                    const armed = p.evaluate((ph) => window.__armAt(ph === "mid" ? `() => { const d = window.__root.querySelector(".glass-dock"); return (parseFloat(d.style.getPropertyValue("--dock-expand-t")) || 0) >= 0.5 && d.hasAttribute("data-morphing"); }` : `() => false`, ph === "mid" ? 1500 : 1400), phase);
                    if (o.coarse) await p.touchscreen.tap(f.x, f.y); else await p.mouse.move(f.x, f.y, { steps: 2 });
                    await armed;
                }
                await sleep(200);
                const bx = await p.evaluate(() => { const d = window.__root.querySelector(".glass-dock"); const r = d.getBoundingClientRect(); const cp = d.querySelector(".dock-capsule-plate")?.getBoundingClientRect(); const l = Math.min(r.left, cp?.left ?? r.left), rr = Math.max(r.right, cp && cp.width > 0 ? cp.right : r.right); return { x: Math.max(0, l - 16), y: Math.max(0, r.top - 16), width: rr - l + 32, height: r.height + 32, T: d.style.getPropertyValue("--dock-expand-t") }; });
                const file = `${CROPS}/capsule.${label}.${eng}.capn${capn}.${o.w}.${phase}.png`;
                await p.screenshot({ path: file, clip: { x: bx.x, y: bx.y, width: Math.min(bx.width, o.w - bx.x), height: bx.height } });
                say(`capsule crop ${label} capn ${capn} ${o.w} ${phase}: T ${bx.T || "(rest)"} -> ${file}`);
            } finally { await c2.close(); }
        }
    }
}

async function cellG10(b, label, dist) {
  for (const bd of ["static", "live"]) {
    const median = async (p, region) => {
        const b64 = (await p.screenshot({ type: "png" })).toString("base64");
        return p.evaluate(async ([b64, r]) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0); const I = g.getImageData(0, 0, bm.width, bm.height); const sx = bm.width / innerWidth; const ch = [[], [], []]; for (let y = Math.ceil(r[1] * sx); y < Math.floor(r[3] * sx); y++) for (let x = Math.ceil(r[0] * sx); x < Math.floor(r[2] * sx); x++) { const i = (y * I.width + x) * 4; ch[0].push(I.data[i]); ch[1].push(I.data[i + 1]); ch[2].push(I.data[i + 2]); } return ch.map((c) => { c.sort((u, v) => u - v); return c[c.length >> 1]; }); }, [b64, region]);
    };
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const CR = (u, v) => { const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]); const x = L(u), y = L(v); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(4); };
    const plateBox = (p) => p.evaluate(() => { const pl = window.__root.querySelector(".glass-dock > .dock-plate:not(.dock-capsule-plate)"); const r = pl.getBoundingClientRect(); return { box: [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)), bf: getComputedStyle(pl).backdropFilter ?? getComputedStyle(pl).webkitBackdropFilter, morph: pl.closest(".glass-dock").hasAttribute("data-morphing"), posture: pl.closest(".glass-dock").classList.contains("collapsed") ? "folded" : "open" }; });
    const q = `n=6&mount=closed&compact=0&cur=1&toggle=run${bd === "live" ? "&bd=live" : ""}`;
    // the rests and the region
    const c0 = await ctxFor(b, dist, { w: 1440, reduce: true });
    let region, restOpen, restFold, spread;
    try {
        const p = await open(c0, q);
        await p.mouse.move(8, 120); await sleep(400);
        const fb = await plateBox(p);
        const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        await p.mouse.move(s.x, s.y, { steps: 2 }); await sleep(900);
        const ob = await plateBox(p);
        region = [Math.max(fb.box[0], ob.box[0]) + 3, Math.max(fb.box[1], ob.box[1]) + 3, Math.min(fb.box[2], ob.box[2]) - 3, Math.min(fb.box[3], ob.box[3]) - 3];
        const opens = []; for (let k = 0; k < 5; k++) { opens.push(await median(p, region)); await sleep(80); }
        restOpen = opens[0];
        spread = Math.max(...opens.map((m) => CR(m, restOpen)));
        await p.mouse.click(8, 120); await sleep(900);
        restFold = await median(p, region);
        results.push({ cell: "g10-rest", label, bd, region, fold: fb, open: ob, restOpen, restFold, spread, openVsFold: CR(restOpen, restFold) });
        say(`g10 ${label} ${bd}: the overlap ${region.map((v) => v.toFixed(1)).join(",")} (folded ${fb.box.join(",")}, open ${ob.box.join(",")}); the rest plate's ink there open ${restOpen}, folded ${restFold} (${CR(restOpen, restFold)}:1 apart); the reader's spread on a still plate ${spread}:1 over five shots, beside the bound 1.02; blur open ${ob.bf}`);
    } finally { await c0.close(); }
    for (const act of ["fold", "open"]) for (const at of [0, 40, 80, 120]) {
        const c = await ctxFor(b, dist, { w: 1440, reduce: true, freeze: true, plate2: PLATE2 });
        try {
            const p = await open(c, q);
            await p.mouse.move(8, 120); await sleep(400);
            const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            if (act === "fold") { await p.mouse.move(s.x, s.y, { steps: 2 }); await sleep(900); }
            const armed = p.evaluate((ms) => window.__armAt(`(t) => t >= ${ms}`, ms + 400), at);
            if (act === "fold") await p.mouse.click(8, 120); else await p.mouse.move(s.x, s.y, { steps: 1 });
            const t = await armed; await sleep(250);
            const pb = await plateBox(p);
            const m = await median(p, region);
            const ref = act === "fold" ? restFold : restOpen, from = act === "fold" ? restOpen : restFold;
            const plate2 = await p.evaluate(() => !!document.querySelector("[data-plate2]"));
            const rec = { cell: "g10", label, bd, act, at, frozenAt: t, plate: pb, ink: m, againstRest: CR(m, ref), againstOther: CR(m, from), plate2, ok: CR(m, ref) <= 1.02 };
            results.push(rec);
            say(`g10 ${label} ${bd}${PLATE2 ? " plate2" : ""} ${act} +${at} ms (frozen at ${t}): the outline ${pb.box.join(",")} (${pb.posture}${pb.morph ? ", morphing" : ""}), the ink in the overlap ${m} against the rest plate's ${rec.againstRest}:1${plate2 ? ", the second plate painting" : ""}; blur ${pb.bf} -> ${rec.againstRest <= 1.02 ? "within 1.02" : "OVER 1.02"}`);
        } finally { await c.close(); }
    }
  }
}


const MEDIAN = async (p, region) => {
    const b64 = (await p.screenshot({ type: "png" })).toString("base64");
    return p.evaluate(async ([b64, r]) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0); const I = g.getImageData(0, 0, bm.width, bm.height); const sx = bm.width / innerWidth; const ch = [[], [], []]; for (let y = Math.ceil(r[1] * sx); y < Math.floor(r[3] * sx); y++) for (let x = Math.ceil(r[0] * sx); x < Math.floor(r[2] * sx); x++) { const i = (y * I.width + x) * 4; ch[0].push(I.data[i]); ch[1].push(I.data[i + 1]); ch[2].push(I.data[i + 2]); } return ch.map((c) => { c.sort((u, v) => u - v); return c[c.length >> 1]; }); }, [b64, region]);
};
const LIN = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const CR13 = (u, v) => { const L = (q) => 0.2126 * LIN(q[0]) + 0.7152 * LIN(q[1]) + 0.0722 * LIN(q[2]); const x = L(u), y = L(v); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(4); };
const UNFREEZE = () => { window.__frozen = false; for (const an of document.getAnimations()) if (an.playState === "paused") an.play(); };
const BOXES = () => { const pl = window.__root.querySelector(".glass-dock > .dock-plate:not(.dock-capsule-plate)"); const r = pl.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2)); };
async function cellG10f(b, label, dist) {
  for (const bd of ["static", "live"]) {
    const q = `n=6&mount=closed&compact=0&cur=1&toggle=run${bd === "live" ? "&bd=live" : ""}`;
    let region;
    { const c0 = await ctxFor(b, dist, { w: 1440, reduce: true }); try { const p = await open(c0, q); await p.mouse.move(8, 120); await sleep(400); const fb = await p.evaluate(BOXES); const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); await p.mouse.move(s.x, s.y, { steps: 2 }); await sleep(900); const ob = await p.evaluate(BOXES); region = [Math.max(fb[0], ob[0]) + 3, Math.max(fb[1], ob[1]) + 3, Math.min(fb[2], ob[2]) - 3, Math.min(fb[3], ob[3]) - 3]; } finally { await c0.close(); } }
    for (const act of ["fold", "open"]) for (const at of [0, 40, 80, 120]) {
        const c = await ctxFor(b, dist, { w: 1440, reduce: true, freeze: true, plate2: PLATE2 });
        try {
            const p = await open(c, q);
            await p.mouse.move(8, 120); await sleep(400);
            const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            if (act === "fold") { await p.mouse.move(s.x, s.y, { steps: 2 }); await sleep(900); }
            const armed = p.evaluate((ms) => window.__armAt(`(t) => t >= ${ms}`, ms + 400), at);
            if (act === "fold") await p.mouse.click(8, 120); else await p.mouse.move(s.x, s.y, { steps: 1 });
            const t = await armed; await sleep(250);
            const m = await MEDIAN(p, region);
            const fb = await p.evaluate(BOXES);
            await p.evaluate(() => window.__thaw()); await sleep(1100);
            await p.evaluate(() => window.__armAt("() => true", 0)); await sleep(250);
            const rb = await p.evaluate(BOXES);
            const ref = await MEDIAN(p, region);
            const rec = { cell: "g10f", label, bd, act, at, frozenAt: t, frameBox: fb, refBox: rb, ink: m, ref, againstSameFrozenRest: CR13(m, ref), ok: CR13(m, ref) <= 1.02 };
            results.push(rec);
            say(`g10f ${label} ${bd}${PLATE2 ? " plate2" : ""} ${act} +${at} ms (frozen at ${t}, the outline ${fb.join(",")}): the overlap ${m} against the rest shot frozen in the same page ${ref} (its outline ${rb.join(",")}): ${rec.againstSameFrozenRest}:1 -> ${rec.ok ? "within 1.02" : "OVER 1.02"}`);
        } finally { await c.close(); }
    }
  }
}
async function cellStart(b, label, dist) {
  for (const bd of ["static", "live"]) for (const act of ["open", "fold"]) {
    const c = await ctxFor(b, dist, { w: 1440, reduce: true });
    try {
        const p = await open(c, `n=6&mount=closed&compact=0&cur=1&toggle=run${bd === "live" ? "&bd=live" : ""}`);
        await p.mouse.move(8, 120); await sleep(400);
        const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock .dock-layer--summary, .glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        if (act === "fold") { await p.mouse.move(s.x, s.y, { steps: 2 }); await sleep(1000); }
        const rp = series(p, () => { const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)").getBoundingClientRect(); return { open: d.classList.contains("expanded"), e: [pl.left, pl.right, pl.top, pl.bottom] }; }, 700);
        await sleep(40);
        if (act === "fold") await p.mouse.click(8, 120); else await p.mouse.move(s.x, s.y, { steps: 1 });
        const rows = await rp;
        const fi = rows.findIndex((r, i) => i > 0 && r.open !== rows[i - 1].open);
        const gaps = rows.slice(1).map((r, i) => r.t - rows[i].t).sort((x, y) => x - y); const med = gaps[gaps.length >> 1];
        const rest0 = rows[Math.max(0, fi - 1)].e, rest1 = rows.at(-1).e;
        const off = (r, ref) => Math.max(...r.e.map((v, k) => Math.abs(v - ref[k])));
        const first = rows.findIndex((r, i) => i >= fi && off(r, rest0) > 0.5);
        const land = rows.findIndex((r, i) => i >= first && rows.slice(i).every((x) => off(x, rest1) <= 0.5));
        const tf = rows[fi]?.t, startMs = first >= 0 ? rows[first].t - tf : null, landMs = land >= 0 ? rows[land].t - tf : null;
        const ok = fi > 0 && startMs != null && startMs <= 2 * med + 0.5 && landMs != null && landMs <= 150 + med;
        results.push({ cell: "start", label, bd, act, flipAt: tf, startMs, landMs, frame: med, ok });
        say(`start ${label} ${bd} ${act}: the flip at +${tf?.toFixed(1)} ms; the outline's first move ${startMs?.toFixed(1)} ms after it (bound two frames, ${(2 * med).toFixed(1)}), it lands ${landMs?.toFixed(1)} ms after it (bound 150 + one frame, ${(150 + med).toFixed(1)}) -> ${ok ? "pass" : "FAIL"}`);
    } finally { await c.close(); }
  }
}
async function cellCapCorner(b, label, dist) {
  const R = () => { const d = window.__root.querySelector(".glass-dock"); let pr = d.querySelector(":scope > [data-h13-lead]"); if (!pr) { pr = document.createElement("i"); pr.setAttribute("data-h13-lead", ""); pr.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;inline-size:var(--_dock-capsule-lead, 0px);block-size:0"; d.appendChild(pr); } const lead = pr.getBoundingClientRect().width; const one = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); const rad = (k) => { const v = cs[k]; const n = parseFloat(v); return v.includes("%") ? (n / 100) * Math.min(r.width, r.height) : n; }; const cap = Math.min(r.width, r.height) / 2; return { w: +r.width.toFixed(2), h: +r.height.toFixed(2), cap: +cap.toFixed(2), r: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"].map((k) => +Math.min(rad(k), cap).toFixed(2)) }; }; const cp = d.querySelector(".dock-capsule-plate"); const shown = cp && getComputedStyle(cp).visibility !== "hidden" && +getComputedStyle(cp).opacity > 0.01 && cp.getBoundingClientRect().width > 1; return { open: d.classList.contains("expanded"), lead: +lead.toFixed(2), main: one(d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)")), cap: shown ? one(cp) : null }; };
  for (const shape of ["pill", "rounded", "card"]) for (const r999 of [false, true]) for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
    const c = await ctxFor(b, dist, o);
    try {
        const p = await open(c, `n=6&mount=closed&compact=0&cur=1&capn=2&shape=${shape}`);
        if (r999) await p.addStyleTag({ content: ".glass-dock { border-radius: 999px; }" });
        await sleep(300);
        const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        const go = async (act) => { if (o.coarse) await p.touchscreen.tap(act === "open" ? s.x : 6, act === "open" ? s.y : 120); else if (act === "open") await p.mouse.move(s.x, s.y, { steps: 2 }); else await p.mouse.click(6, 120); };
        let worst = 0, at = "", frames = 0, capFrames = 0;
        for (const act of ["open", "fold"]) {
            const rp = series(p, R, 900); await sleep(30); await go(act); const rows = await rp;
            for (const r of rows) {
                if (!r.main) continue; frames++;
                // the dock shape's corner in that frame: the source's own `--_dock-capsule-lead` (the dock's corner the
                // plates take), each plate's outer corners clamped to half its own cross
                const mw = Math.min(r.lead, r.main.cap), outer = r.cap ? [r.main.r[0], r.main.r[3]] : r.main.r, mo = Math.max(...outer.map((v) => Math.abs(v - mw)));
                if (mo > worst) { worst = mo; at = `${act} +${r.t} ms the dock plate ${r.main.r.join("/")} against ${mw}`; }
                if (r.cap) { capFrames++; const cw = Math.min(r.lead, r.cap.cap); const off = Math.max(Math.abs(r.cap.r[1] - cw), Math.abs(r.cap.r[2] - cw)); if (off > worst) { worst = off; at = `${act} +${r.t} ms the capsule plate's outer corners ${r.cap.r[1]}/${r.cap.r[2]} against ${cw}`; } }
            }
            await sleep(500);
        }
        const ok = worst <= 0.5 && capFrames > 0;
        results.push({ cell: "capcorner", label, shape, r999, w: o.w, frames, capFrames, worst: +worst.toFixed(2), at, ok });
        say(`capcorner ${label} ${shape}${r999 ? " +999px on .glass-dock" : ""} ${o.w}: ${capFrames} frames paint the capsule plate; its corner at most ${worst.toFixed(2)} px off the dock plate's in the same frame${at ? ` (${at})` : ""} -> ${ok ? "pass" : capFrames ? "FAIL" : "no capsule frame read"}`);
    } finally { await c.close(); }
  }
}


async function cellPillHost(b, label, dist) {
  // RU-324's pill host cell: a pill dock (the invitation page's default shape) whose host sets `--radius-dock: 1rem` on
  // `.glass-dock` from the page's first paint: its one-row corner reads min(--radius-dock, half its cross), 16 px, open
  // and folded, on every frame of an open and a fold; the one-row rule without min() (ru324-nomin) reads half its cross.
  for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
    const c = await ctxFor(b, dist, o);
    try {
      await c.addInitScript(() => { const st = document.createElement("style"); st.textContent = ".glass-dock { --radius-dock: 1rem; }"; const put = () => { if (document.head && !st.isConnected) { document.head.appendChild(st); return true; } return false; }; if (!put()) { const mo = new MutationObserver(() => { if (put()) mo.disconnect(); }); mo.observe(document, { childList: true, subtree: true }); } });
      const p = await open(c, "n=6&mount=closed&compact=0&cur=1&toggle=run&shape=pill");
      const R = () => { const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const r = pl.getBoundingClientRect(); const cross = Math.min(r.width, r.height); return { used: Math.min(parseFloat(getComputedStyle(pl).borderTopLeftRadius) || 0, cross / 2), want: Math.min(16, cross / 2), cross, open: d.classList.contains("expanded") }; };
      const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      let worst = 0, at = "", n = 0;
      for (const act of ["open", "fold"]) {
        const rp = series(p, R, 900); await sleep(30);
        if (o.coarse) await p.touchscreen.tap(act === "open" ? s.x : 6, act === "open" ? s.y : 120); else if (act === "open") await p.mouse.move(s.x, s.y, { steps: 2 }); else await p.mouse.click(6, 120);
        for (const r of await rp) { n++; const off = Math.abs(r.used - r.want); if (off > worst) { worst = off; at = `${act} +${r.t} ms ${r.open ? "open" : "folded"} used ${r.used.toFixed(2)} want ${r.want.toFixed(2)} (cross ${r.cross.toFixed(1)})`; } }
        await sleep(500);
      }
      results.push({ cell: "pillhost", label, w: o.w, frames: n, worst: +worst.toFixed(2), at, ok: worst <= 0.5 });
      say(`pillhost ${label} ${o.w}: a pill dock with --radius-dock: 1rem, over ${n} frames of an open and a fold its corner at most ${worst.toFixed(2)} px off min(16, half its cross)${at ? ` (${at})` : ""} -> ${worst <= 0.5 ? "pass" : "FAIL"}`);
    } finally { await c.close(); }
  }
}

const b = await pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
try {
    for (const [label, dist] of Object.entries(DIST)) {
        if (ONLY.includes("reopen")) await cellReopen(b, label, dist);
        if (ONLY.includes("capsule")) await cellCapsule(b, label, dist);
        if (ONLY.includes("g10")) await cellG10(b, label, dist);
        if (ONLY.includes("g10f")) await cellG10f(b, label, dist);
        if (ONLY.includes("start")) await cellStart(b, label, dist);
        if (ONLY.includes("capcorner")) await cellCapCorner(b, label, dist);
        if (ONLY.includes("pillhost")) await cellPillHost(b, label, dist);
    }
} finally { await b.close(); writeFileSync(outFile, JSON.stringify(results, null, 1)); }
