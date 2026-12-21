// fivey14m.mjs: MEASURE-14 part M. m14/fivey14.mjs with one change: the step `build` writes no rule, so the build's own
// dark current step is read (`--steps build`). Its header follows.
// fivey14.mjs <port> <log.json> [--engine chromium|webkit] [--takes 3] [--steps 8,7,5] [--cells page@ground,...]
// [--reduce]: MEASURE-14 part H.4 (RU-382 as amended R13-1, M13-11; RU-419) and H.3's G-15 pressed-current cells.
// m13/fivey13.mjs's two readers on ONE frame (the ink reader and the labeller, READ below unchanged), on its five
// grounds (dock-comp's nav, dials and paper; field, flat, grid and daraksha), dark, open, device scale 1 and 2, with
// three changes: (1) Chromium runs with the GPU and ANGLE flags (m14/gpu.cjs; RU-381) and every frame carries the blur
// figure (m14/blur14.mjs) taken in the same page just before it, and the renderer string; (2) the candidates 8, 7 and 5 %
// are written in turn on one opened dock (`.dark .glass-dock { --dock-control-active-bg: N % of the dock's ink }`), each
// read at rest (the pointer parked on the plate's end padding, no seat hovered) and with each current seat held pressed
// (the dock's 2 % press layer over its fill, `dock.css:297-302`), the pressed seat's words read in that frame; (3) the
// verdict is the LOWEST reading over takes, scales and both readers (M13-11), per candidate: a candidate holds if every
// current word at rest and every pressed current word reads 4.5 or more by it. `--reduce` emulates Reduce Motion, where
// the press layer is 6 % (`dock.css:304-311`): printed, never gating (R13-1).
import { writeFileSync } from "node:fs";
import { launch14, openDock, parkPointer, settle, sleep, DOCK } from "../m14/dock14.mjs";
import { blurFigure, rendererOf, BLUR_MAX } from "../m14/blur14.mjs";
const a = process.argv.slice(2); const [port, logFile] = a;
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const engine = val("--engine", "chromium"); const TAKES = +val("--takes", "3"); const REDUCE = a.includes("--reduce");
const STEPS = val("--steps", "8,7,5").split(",");
const CELLS = val("--cells", "nav@field,nav@flat,nav@grid,nav@daraksha,dials@field,dials@flat,dials@grid,dials@daraksha,paper@field,paper@flat").split(",").map((x) => x.split("@"));
const READ = async ({ b64 }) => {
    const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const cv = new OffscreenCanvas(bm.width, bm.height); const g = cv.getContext("2d", { willReadFrequently: true }); g.drawImage(bm, 0, 0);
    const img = g.getImageData(0, 0, bm.width, bm.height);
    const sx = bm.width / innerWidth;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const L = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = L(u), y = L(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const oc = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
    const rgba = (css) => { oc.clearRect(0, 0, 1, 1); oc.fillStyle = "#000"; oc.fillStyle = css; oc.fillRect(0, 0, 1, 1); const d = oc.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const px = (x, y) => { const i = (y * img.width + x) * 4; return [img.data[i], img.data[i + 1], img.data[i + 2]]; };
    const modal = (pts) => { const m = new Map(); for (const q of pts) { const k = (q[0] >> 4) * 256 + (q[1] >> 4) * 16 + (q[2] >> 4); const e = m.get(k) || [0, 0, 0, 0]; e[0] += q[0]; e[1] += q[1]; e[2] += q[2]; e[3]++; m.set(k, e); } let best = null; for (const e of m.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]] : null; };
    // ink9's ring: 2 px wide, 1 px outside the box, in CSS px, taken at the image's scale
    const ringPts = (r, off, wd) => { const o = []; const L0 = Math.floor((r.left - off - wd) * sx), T0 = Math.floor((r.top - off - wd) * sx), R0 = Math.ceil((r.right + off + wd) * sx), B0 = Math.ceil((r.bottom + off + wd) * sx); const iw = Math.round(wd * sx); for (let y = T0; y < B0; y++) for (let x = L0; x < R0; x++) { const inner = x >= L0 + iw && x < R0 - iw && y >= T0 + iw && y < B0 - iw; if (!inner && x >= 0 && y >= 0 && x < img.width && y < img.height) o.push(px(x, y)); } return o; };
    const d = document.querySelector("[data-story-stage] .glass-dock");
    const ink = [];
    const tw = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!/[\p{L}\p{N}]/u.test(n.data)) continue;
        const el = n.parentElement; if (!el || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest(".sr-only")) continue;
        const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); if (q.width < 2 || q.height < 2) continue;
        let op = 1; for (let e = el; e && e !== document.body; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
        const c = rgba(getComputedStyle(el).color); const bg = modal(ringPts(q, 1, 2)); if (!bg) continue;
        const al = c[3] * op; const mix = [0, 1, 2].map((i) => c[i] * al + bg[i] * (1 - al));
        ink.push({ text: n.data.trim().slice(0, 16), cr: +CR(mix, bg).toFixed(3), bg: bg.map(Math.round) });
    }
    const label = [];
    for (const cur of d.querySelectorAll("[aria-current]:not([aria-current=false]), [aria-pressed='true'], [aria-selected='true'], [data-state='on'], [data-state='active']")) {
        if (!cur.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const b = cur.getBoundingClientRect(); if (b.width < 8) continue;
        const cs = getComputedStyle(cur), clip = cs.backgroundClip, nn = (k) => parseFloat(cs[k]) || 0; const inC = clip === "content-box", inP = inC || clip === "padding-box";
        const r = { left: b.left + (inP ? nn("borderLeftWidth") : 0) + (inC ? nn("paddingLeft") : 0), right: b.right - (inP ? nn("borderRightWidth") : 0) - (inC ? nn("paddingRight") : 0), top: b.top + (inP ? nn("borderTopWidth") : 0) + (inC ? nn("paddingTop") : 0), bottom: b.bottom - (inP ? nn("borderBottomWidth") : 0) - (inC ? nn("paddingBottom") : 0) };
        const ic = rgba(cs.color).slice(0, 3); const pts = [];
        for (let y = Math.ceil(r.top * sx); y < Math.floor(r.bottom * sx); y++) for (let x = Math.ceil(r.left * sx); x < Math.floor(r.right * sx); x++) { const q = px(x, y); if (CR(q, ic) >= 1.6) pts.push(q); }
        const f = modal(pts);
        label.push({ name: (cur.getAttribute("aria-label") || cur.textContent).trim().slice(0, 16), wordsOnCurrent: f ? +CR(ic, f).toFixed(3) : null, fill: f?.map(Math.round), ink: ic });
    }
    return { sx, ink, label };
};
const b = await launch14(engine);
const out = { engine, renderer: rendererOf(b, engine), reduce: REDUCE, steps: STEPS, BLUR_MAX, frames: [] };
const CUR = "[aria-current]:not([aria-current=false]), [aria-pressed='true'], [aria-selected='true'], [data-state='on'], [data-state='active']";
// pressed: the current page and the selected segment only (seats: a seat element holding no other seat); a bare
// aria-pressed switch (the theme seat) is read at rest and never pressed, since its release turns the theme (C4 keeps it
// bare). In Chromium the press is the element's own `:active` (and `:hover`), forced by CDP's CSS.forcePseudoState on
// the element the dock's press rule paints (a selected segment's press lands on its indicator, `dock.css:292-296`), so
// no release clicks and no page state moves; in WebKit (printed) the press is a real held button, released in place,
// and the page is loaded again if the release moved what is current.
const PRESS = "[aria-current]:not([aria-current=false]), [aria-selected='true'], [data-state='active'], [data-active], .is-active, .active";
const SEAT = ".dock-icon-button, .dock-tab-button, .dock-trigger, .segmented-tab, [role=tab], a, button";
const curSeats = (p) => p.evaluate(({ s, PRESS, SEAT }) => { let k = 0; document.querySelectorAll("[data-fivey14]").forEach((e) => e.removeAttribute("data-fivey14")); return [...document.querySelector(s).querySelectorAll(PRESS)].filter((e) => e.matches(SEAT) && !e.querySelector(SEAT) && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width >= 8).map((e) => { const r = e.getBoundingClientRect(); const ind = e.closest(".segmented-tabs")?.querySelector(".segmented-indicator"); const tgt = ind || e; const id = String(++k); tgt.setAttribute("data-fivey14", id); return { name: (e.getAttribute("aria-label") || e.textContent).trim().slice(0, 16), x: r.x + r.width / 2, y: r.y + r.height / 2, id, on: ind ? "indicator" : "seat" }; }); }, { s: DOCK, PRESS, SEAT });
async function force(p, id, classes) {
    const cdp = p.__cdp14 || (p.__cdp14 = await p.context().newCDPSession(p));
    if (!p.__cssOn) { await cdp.send("DOM.enable"); await cdp.send("CSS.enable"); p.__cssOn = true; }
    const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
    const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: `[data-fivey14="${id}"]` });
    if (!nodeId) return false;
    await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: classes });
    return true;
}
const isOpen = (p) => p.evaluate((s) => document.querySelector(s).classList.contains("expanded"), DOCK);
async function shot(p, rec) {
    const bf = await blurFigure(p);
    const b64 = (await p.screenshot({ type: "png" })).toString("base64");
    const r = await p.evaluate(READ, { b64 });
    const words = r.label.filter((x) => x.wordsOnCurrent != null);
    const ink = r.ink.filter((x) => /[A-Za-z0-9]/.test(x.text));
    const curNames = new Set(r.label.map((x) => x.name));
    const pick = (name) => ({ label: r.label.filter((x) => x.name === name).map((x) => x.wordsOnCurrent), ink: ink.filter((x) => x.text === name).map((x) => x.cr) });
    const curMin = Math.min(...words.map((x) => x.wordsOnCurrent), ...ink.filter((x) => curNames.has(x.text)).map((x) => x.cr));
    const f = { ...rec, blur: bf.figure, blurOk: engine === "chromium" ? bf.ok : null, label: r.label.map((x) => ({ name: x.name, w: x.wordsOnCurrent })), inkCur: ink.filter((x) => curNames.has(x.text)), curMin, pressedWords: rec.pressed ? pick(rec.pressed) : null };
    if (rec.pressed) { const v = [...f.pressedWords.label, ...f.pressedWords.ink].filter((x) => x != null); f.pressedMin = v.length ? Math.min(...v) : null; }
    out.frames.push(f);
    console.log(`fivey14 ${engine}${REDUCE ? " reduce" : ""} ${rec.page}@${rec.ground} ${rec.step}% dpr ${rec.dpr} take ${rec.take} ${rec.pressed ? "PRESSED " + rec.pressed : "rest"}${rec.open ? "" : " (NOT OPEN)"}: blur ${bf.figure}; current words ${r.label.map((x) => `${x.name} ${x.wordsOnCurrent}`).join(", ")}; ink ${f.inkCur.map((x) => `${x.text} ${x.cr}`).join(", ")}${rec.pressed ? `; pressed ${f.pressedMin}` : ""}`);
}
try {
    for (const [PAGE, GROUND] of CELLS) for (const dpr of [1, 2]) for (let take = 1; take <= TAKES; take++) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: dpr, colorScheme: "dark", reducedMotion: REDUCE ? "reduce" : "no-preference" });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=${PAGE}&ground=${GROUND}&scheme=dark`);
            await p.waitForFunction(() => window.__animReady === true, null, { timeout: 60000 }).catch(() => {});
            await p.waitForSelector(DOCK, { timeout: 60000 });
            await p.evaluate(() => document.documentElement.classList.add("dark"));
            let st = await p.addStyleTag({ content: "/* fivey14 step */" });
            await sleep(2000);
            let open = await openDock(p);
            for (const step of STEPS) {
                await st.evaluate((e, n) => { e.textContent = n === "build" ? "/* the build's own step */" : `.dark .glass-dock, .glass-dock.dark { --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${n}%, transparent) !important; }`; }, step);
                await sleep(350);
                if (!(await isOpen(p))) open = await openDock(p);
                if (!REDUCE) await shot(p, { page: PAGE, ground: GROUND, dpr, take, step, open: await isOpen(p) });
                for (const seat of await curSeats(p)) {
                    if (!(await isOpen(p))) { await openDock(p); }
                    const s2 = (await curSeats(p)).find((x) => x.name === seat.name) || seat;
                    if (engine === "chromium") {
                        if (!(await force(p, s2.id, ["active", "hover"]))) continue;
                        await sleep(260);
                        await shot(p, { page: PAGE, ground: GROUND, dpr, take, step, pressed: seat.name, on: s2.on, how: "forced :active", open: await isOpen(p) });
                        await force(p, s2.id, []); await sleep(200);
                    } else {
                        const before = (await curSeats(p)).map((x) => x.name).join("|");
                        await p.mouse.move(s2.x, s2.y, { steps: 2 }); await sleep(180); await p.mouse.down(); await sleep(220);
                        await shot(p, { page: PAGE, ground: GROUND, dpr, take, step, pressed: seat.name, on: s2.on, how: "held button", open: await isOpen(p) });
                        await p.mouse.up(); await sleep(250);
                        if (!(await isOpen(p))) await openDock(p); else await parkPointer(p);
                        if ((await curSeats(p)).map((x) => x.name).join("|") !== before) { await p.reload(); await p.waitForSelector(DOCK, { timeout: 60000 }); await p.evaluate(() => document.documentElement.classList.add("dark")); st = await p.addStyleTag({ content: step === "build" ? "/* the build's own step */" : `.dark .glass-dock, .glass-dock.dark { --dock-control-active-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${step}%, transparent) !important; }` }); await sleep(1500); await openDock(p); }
                    }
                    await settle(p);
                }
            }
        } finally { await c.close(); }
    }
} finally {
    await b.close();
    out.verdict = {};
    for (const step of STEPS) {
        const fr = out.frames.filter((f) => f.step === step && f.open);
        const rest = fr.filter((f) => !f.pressed).map((f) => f.curMin).filter(Number.isFinite);
        const pr = fr.filter((f) => f.pressed).map((f) => f.pressedMin).filter((x) => x != null);
        const lo = (v) => (v.length ? Math.min(...v) : null);
        const blurBad = engine === "chromium" ? fr.filter((f) => !f.blurOk).length : null;
        const byCell = {};
        for (const f of fr) { const k = `${f.page}@${f.ground}`; byCell[k] = byCell[k] || { rest: [], pressed: [] }; if (f.pressed) byCell[k].pressed.push(f.pressedMin); else byCell[k].rest.push(f.curMin); }
        const cells = Object.fromEntries(Object.entries(byCell).map(([k, v]) => [k, { rest: lo(v.rest.filter(Number.isFinite)), pressed: lo(v.pressed.filter((x) => x != null)) }]));
        const lr = lo(rest), lp = lo(pr);
        out.verdict[step] = { restLowest: lr, pressedLowest: lp, holds: lr != null && lr >= 4.5 && (REDUCE || lp == null || lp >= 4.5) && (lp == null || lp >= 4.5), frames: fr.length, blurRefused: blurBad, cells };
        console.log(`${step}% ${engine}${REDUCE ? " reduce (printed)" : ""}: lowest current word at rest ${lr}, lowest pressed current word ${lp}${engine === "chromium" ? `; frames without blur ${blurBad}` : ""} -> ${out.verdict[step].holds ? "HOLDS" : "does not hold"}; by cell ${Object.entries(cells).map(([k, v]) => `${k} ${v.rest}/${v.pressed}`).join(", ")}`);
    }
    writeFileSync(logFile, JSON.stringify(out, null, 1));
}
