// owner12.mjs: MEASURE-12 part H.5, the owner's frames for the twelfth's strips (the measure seat shoots them on the merged
// build once the source items land; this seat builds the tool). m11/owner12.mjs with these changes, the rest unchanged:
//   q19   RU-263 (M20): the frame waits for the dialog's entry to finish, its crop holds the dialog's title box and the dock,
//         and its label is written from the frame's DOM: the title's opacity through its ancestors (ink10's `eop`) at 1
//         and the title's box inside the crop; a frame that holds neither is refused (no label is written for it).
//   q25   RU-264 (M14): each label prints its corner against half its cross: "a full capsule" where they agree within
//         0.5 px; "a one-row corner, N px" only where the corner equals min(--radius-dock, --dock-cross / 2) within 0.5 px;
//         else "a corner of N px".
//   q23z  RU-317: one frame, Layers hovered beside Grid current on canvas tools, light, at 6.5 % and at 5 %; each label
//         prints the hover's and the current's steps against each other and against the dock, from the frame's pixels.
//   q23zpair RU-317: one frame, Layers hovered beside Grid current at 6.5 % and 5 %, labels from the frame's pixels.
//   q23   RU-305 (the resume): the set adds nav on the white grid page in light, its label from the frame's pixels.
//   q29   RU-265: the films' composition (`w-films`, atlas's production header with its lift) folded, open, 1 s after
//         the pointer leaves and folded by a press outside, light and dark; q14's set is the pair's first half.
// The other sets the twelfth's order names (q23's grid-light frame, q24's toggle strip, q31's capn=4 frames and
// titles, row 128 of the 184 px route, q33's (B)) are m12/owner12w.mjs's and m12/row128.mjs's.
// owner11's header:
// owner12.mjs: MEASURE-11 part H6, the owner's frames for the eleventh's strips (the measure seat shoots them on the
// merged build; this seat builds the tool). m10/owner10.mjs with these changes, the rest unchanged:
//   q19   RU-202: the first frame is the stage, so the crop holds the dialog and the dock together.
//   q23   RU-201: on canvas tools Grid and Draw are toggles, both on; Draw is pressed off before the shot so one seat is
//         current (Grid), and the label names it.
//   q23z  RU-201 (question 24): canvas tools' Grid and Draw (the pencil) each shot alone, hovered and current, cropped
//         tight (6 px) so the strip shows them enlarged: the fill's disc against a square glyph's corners.
//   q24   RU-212: the folded vertical dock (w-vert, a 64 px disc) beside the folded horizontal pill (w-pill, 56 px).
// The JSON is owner12.<label>.<engine>.json. owner10's header:
// owner10.mjs: MEASURE-10 part H9, the owner's frames for the tenth's strips (the measure seat shoots them; this seat
// builds the tool). m9m/ownerm.mjs with these changes, the rest unchanged:
//   q5    RU-135: the strip's rounded dock is w-roundf (shape="rounded", one glyph in #collapsed), beside the card and the
//         pill; w-rounded (no face) stays a cell of the page and leaves the strip.
//   q14   RU-136: besides the three frames, every animation frame of the open and of the fold (a press outside) is read:
//         the legend's left edge and the plate's box per frame, written as the set q14frames. The label says in how many
//         frames the legend moves and how far it goes in its largest frame; one frame is question 29's fact.
//   q23   RU-132: hover against current at 5 % beside 6.5 % in light (this build's light step is 6.5 %), on nav,
//         action-row, canvas-tools and dials on the warm field: per frame the hovered seat against the current one and
//         against the dock behind it, from the frame's pixels.
//   q25   RU-126, choice 37: w-tall and w-xf at its two-line face (Assets), light, open at rest, each in both forms: the
//         build's (a dock taller than one row keeps the one-row corner) and the other (a full stadium, its corner half
//         the painted cross, the content padded in by the difference at each end), each with its corner in px.
// Writes <out>/<set>.<label>.<engine>.<k>.png and <out>/owner10.<label>.<engine>.json.
// ownerm.mjs: m9/owner9m.mjs for MEASURE-9 part M. One change: question 18's hover steps are each injected (this build's
// hover is 6.5 % in light and 5 % in dark, tokens/glass.css), and labelled so; the rest is owner9m's, unchanged.
// owner9m.mjs (m9/mkowner9.py writes it from pm/ownerm.mjs; RU-107, RU-122: see that script) <port> <out-dir> [--engine chromium|webkit] [--only set,...] [--label build|proto|today]: MEASURE-8 part M, the
// frames for the owner's questions 14 and 18 to 21 on the measure's one build of the tip (question 10's frames are
// m8/plate8.mjs's; question 12 is a table). m8/owner9.mjs's helpers and rules, unchanged: a dock is opened only when folded
// and by its folded face; every frame records the document's scheme and the dock's posture at the shot, and pm/stripsm.py
// refuses a frame whose scheme or posture is not its label's; crops are clamped to the stage's box. Sets:
//   q14   atlas's head row at 1440, folded, open and 1 s into the linger: the legend's shift in px and the plate's cover of
//         it in px2, read from the frame's own boxes. With --label proto (the tree's dev server with S7's arith prototype,
//         s8/ru61b.py, applied): the same row and the in-flow dock beside a legend, labelled as the overlay not built
//   q18   nav at 1440, the pointer resting on Home beside the current page (Reports, its fill 10 %): hover at 5, 6.5 and
//         8 % (8 % is this build's), and 10 % (the previous build's hover) for reference, each label with the hover
//         against the current page's fill and against the dock behind it, read from the frame's pixels
//   q19   w-g8 at 1440: a dialog opened from a dock seat, a press on the dimmed page behind it, the dock after its pause;
//         beside it a menu opened from a seat and a press outside it
//   q20   the controls dock (w-ctl, four controls) at 1440: at rest, the pointer on it, after its pause; at 390 at rest;
//         one control (w-ctl1)
//   q21   nav (current Reports) and dials (5Y, Lin) in dark on the warm field and on the dark grid: the current seat's
//         words against its patch and the patch against the dock behind it; with --label today on v11.0.2's page
//   scroll the question 10 compositions (nav, pill) at 390 on a touch: scrollWidth against clientWidth, both schemes
// One browser, a context per cell, closed in finally.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const [port, out] = a;
const engine = val("--engine", "chromium");
const ONLY = val("--only", null);
const LABEL = val("--label", "build");
const GROUND = val("--ground", "");
const want = (k) => !ONLY || ONLY.split(",").includes(k);
const TODAY_CSS = readFileSync(new URL("../m7/states/ladder-today.css", import.meta.url), "utf8");
mkdirSync(out, { recursive: true });
const meta = [];
let curPage = null;
const schemeOf = (p) => p.evaluate(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
const postureOf = (p, sel) => p.evaluate((s) => { const d = document.querySelector(s); return d ? (d.classList.contains("collapsed") ? "folded" : d.classList.contains("expanded") ? "open" : "rest") : null; }, sel);
const push = async (m) => { m.scheme = curPage ? await schemeOf(curPage).catch(() => null) : null; if (m.dock && curPage) m.posture = await postureOf(curPage, m.dock).catch(() => null); meta.push(m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let browser;
async function cell({ w, scheme, url, css, coarse }, fn) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, deviceScaleFactor: 2, colorScheme: scheme, ...(coarse ? { hasTouch: true, ...(engine === "chromium" ? { isMobile: true } : {}) } : {}) });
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
// a crop around an element, clamped to the stage's box (the comp page's stage, else the harness stage) and the viewport
// free: the controls dock sits at the window's corner, outside the stage, so its frames are limited by the viewport only.
const crop = async (p, sel, file, pad = 24, free = false) => {
    const b = await p.locator(sel).first().boundingBox();
    const st = await p.evaluate(() => { const s = document.querySelector("[data-testid=comp-stage]") ?? document.querySelector("[data-testid=wi8-stage]"); const r = s?.getBoundingClientRect(); return r ? [r.left, r.top, r.right, r.bottom] : null; });
    const vp = p.viewportSize();
    const lim = st && !free ? [Math.max(0, st[0]), Math.max(0, st[1]), Math.min(vp.width, st[2]), Math.min(vp.height, st[3])] : [0, 0, vp.width, vp.height];
    const x0 = Math.max(lim[0], b.x - pad), y0 = Math.max(lim[1], b.y - pad), x1 = Math.min(lim[2], b.x + b.width + pad), y1 = Math.min(lim[3], b.y + b.height + pad);
    await p.screenshot({ path: file, clip: { x: x0, y: y0, width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0) } });
};
const isOpen = (p, sel) => p.evaluate((s) => document.querySelector(s)?.classList.contains("expanded") ?? false, sel);
const openDock = async (p, sel, coarse) => {
    if (await isOpen(p, sel)) return true;
    const face = p.locator(`${sel} .dock-layer--summary`).first();
    const b = (await face.count()) ? await face.boundingBox() : null;
    if (!b || b.width < 2) return false;
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    if (coarse) await p.touchscreen.tap(cx, cy);
    else { await p.mouse.move(b.x - 8, cy); await p.mouse.move(cx, cy, { steps: 3 }); }
    await sleep(1000);
    if (!(await isOpen(p, sel)) && !coarse) { await p.mouse.click(cx, cy); await sleep(900); }
    return isOpen(p, sel);
};
// a seat's fill (its box's modal colour with its own ink masked) against another's and against the ring outside it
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
        // H9 (q23): a fill clipped to the content box (a glyph seat, `background-clip: content-box`) is read inside that box,
        // as ink9 reads it; read over the border box, the unfilled padding outweighs a fill seen between a glyph's strokes.
        const fill = (el) => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el), clip = cs.backgroundClip, n = (k) => parseFloat(cs[k]) || 0; const inC = clip === "content-box", inP = inC || clip === "padding-box"; const r = { left: b.left + (inP ? n("borderLeftWidth") : 0) + (inC ? n("paddingLeft") : 0), right: b.right - (inP ? n("borderRightWidth") : 0) - (inC ? n("paddingRight") : 0), top: b.top + (inP ? n("borderTopWidth") : 0) + (inC ? n("paddingTop") : 0), bottom: b.bottom - (inP ? n("borderBottomWidth") : 0) - (inC ? n("paddingBottom") : 0) }; const oc = new OffscreenCanvas(1, 1).getContext("2d"); oc.fillStyle = getComputedStyle(el).color; oc.fillRect(0, 0, 1, 1); const ink = [...oc.getImageData(0, 0, 1, 1).data].slice(0, 3); const pts = []; for (let y = Math.ceil(r.top * sx); y < Math.floor(r.bottom * sx); y++) for (let x = Math.ceil(r.left * sx); x < Math.floor(r.right * sx); x++) { const q = px(x, y); if (CR(q, ink) >= 1.6) pts.push(q); } return modal(pts); };
        const ring = (el) => { const r = el.getBoundingClientRect(); const pts = []; for (let y = Math.floor((r.top - 4) * sx); y < Math.ceil((r.bottom + 4) * sx); y++) for (let x = Math.floor((r.left - 4) * sx); x < Math.ceil((r.right + 4) * sx); x++) { const inner = x >= (r.left - 1) * sx && x < (r.right + 1) * sx && y >= (r.top - 1) * sx && y < (r.bottom + 1) * sx; if (!inner && x >= 0 && y >= 0 && x < img.width && y < img.height) pts.push(px(x, y)); } return modal(pts); };
        const A = document.querySelector(aSel), B = document.querySelector(bSel);
        if (!A || !B) return null;
        const fa = fill(A), fb = fill(B), ga = ring(A);
        const inkOf = (el) => { const oc = new OffscreenCanvas(1, 1).getContext("2d"); oc.fillStyle = getComputedStyle(el).color; oc.fillRect(0, 0, 1, 1); return [...oc.getImageData(0, 0, 1, 1).data].slice(0, 3); }; const gb = ring(B); return { hover: fa?.map(Math.round), current: fb?.map(Math.round), ground: ga?.map(Math.round), groundB: gb?.map(Math.round), againstCurrent: fa && fb ? +CR(fa, fb).toFixed(2) : null, againstGround: fa && ga ? +CR(fa, ga).toFixed(2) : null, currentAgainstGround: fb && gb ? +CR(fb, gb).toFixed(2) : null, wordsOnCurrent: fb ? +CR(inkOf(B), fb).toFixed(2) : null };
    }, { shot, aSel, bSel });
};
const DOCK = "[data-story-stage] .glass-dock";

const tipOf = async (p, sel) => p.evaluate((s) => document.querySelector(s)?.classList.contains("collapsed") ? "folded" : document.querySelector(s)?.classList.contains("expanded") ? "open" : "rest", sel);
const waitFold = async (p, sel, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if ((await tipOf(p, sel)) === "folded") return Date.now() - t0; await sleep(100); } return null; };
const stageShot = async (p, file) => {
    const st = await p.evaluate(() => { const s = document.querySelector("[data-testid=wi8-stage]") ?? document.body; const r = s.getBoundingClientRect(); return [Math.max(0, r.left), Math.max(0, r.top), Math.min(innerWidth, r.right), Math.min(innerHeight, r.bottom)]; });
    await p.screenshot({ path: file, clip: { x: st[0], y: st[1], width: st[2] - st[0], height: st[3] - st[1] } });
};
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) });
    let k = 0;
    if (want("q14") && LABEL !== "today") for (const scheme of ["light", "dark"]) {
        const rows = LABEL === "proto" ? [["w-atlas", "w-atlas-row", "w-atlas-legend", "atlas's figure header"], ["w-inflow", "w-inflow-row", "w-inflow-beside", "a dock in a row beside a legend"]] : [["w-atlas", "w-atlas-row", "w-atlas-legend", "atlas's figure header"]];
        for (const [id, row, nb, what] of rows) await cell({ w: 1440, scheme, url: `?c=dock-wi8&cell=${id}` }, async (p) => {
            const box = (sel) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, sel);
            const read = async () => { const d = await p.evaluate((id) => { const e = document.querySelector(`[data-testid=${id}]`); const r = (e.querySelector(":scope > .dock-plate") ?? e).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, id); const l = await box(`[data-testid=${nb}]`); const cov = Math.round(Math.max(0, Math.min(d[2], l[2]) - Math.max(d[0], l[0])) * Math.max(0, Math.min(d[3], l[3]) - Math.max(d[1], l[1]))); return { d, l, cov }; };
            const who = LABEL === "proto" ? "the overlay that is not built (a prototype)" : "this build";
            if (GROUND) await p.evaluate((g) => { document.documentElement.style.background = g; document.body.style.background = g; for (const s of document.querySelectorAll("[data-testid=wi8-stage], [data-story-stage]")) s.style.background = g; }, GROUND);
            const groundAt = () => p.evaluate(() => { const s = document.querySelector("[data-testid=wi8-stage]") ?? document.body; return getComputedStyle(s).backgroundColor; });
            await p.mouse.move(2, 880); await sleep(400);
            const r0 = await read();
            const shot = async (label, wanted, extra = {}) => { const file = `${out}/q14.${LABEL}.${engine}.${k++}.png`; await crop(p, id === "w-inflow" ? `[data-testid=${id}] .dock-plate` : `[data-testid=${row}]`, file, 16); await push({ set: "q14", ground: await groundAt(), row: id, file, dock: `[data-testid=${id}]`, wanted, label: `${what}, ${who}: ${label}; ${scheme}`, ...extra }); };
            await shot("the dock folded", "folded");
            // RU-136: every frame of the open, the legend's left edge and the plate's box
            const rec = (ms) => p.evaluate(({ id, nb, ms }) => new Promise((res) => { const rows = [], t0 = performance.now(); window.__q14on = false; const tick = () => { window.__q14on = true; const e = document.querySelector(`[data-testid=${id}]`); const d = (e.querySelector(":scope > .dock-plate") ?? e).getBoundingClientRect(); const l = document.querySelector(`[data-testid=${nb}]`).getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), legend: +l.left.toFixed(2), plate: [+d.left.toFixed(2), +d.right.toFixed(2)], morph: e.hasAttribute("data-morphing") }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); }), { id, nb, ms });
            const moves = (rows) => { const st = []; for (let i = 1; i < rows.length; i++) { const d = Math.abs(rows[i].legend - rows[i - 1].legend); if (d > 0.01) st.push(+d.toFixed(2)); } return { frames: st.length, largest: st.length ? Math.max(...st) : 0, total: +Math.abs(rows.at(-1).legend - rows[0].legend).toFixed(2) }; };
            // the act waits for the recorder's first frame: in smoke 2 the dark fold's press landed before it
            const started = () => p.waitForFunction(() => window.__q14on === true, null, { timeout: 2000 });
            const recOpen = rec(1500); await started();
            await openDock(p, `[data-testid=${id}]`, false);
            const fOpen = await recOpen; const mOpen = moves(fOpen);
            meta.push({ set: "q14frames", row: id, scheme, phase: "open", ...mOpen, rows: fOpen });
            await sleep(200);
            const r1 = await read();
            const shift = Math.round(Math.max(Math.abs(r1.l[0] - r0.l[0]), Math.abs(r1.l[2] - r0.l[2])));
            await shot(`the dock open: the legend moves ${shift} px, ${mOpen.frames === 1 ? "all of it in one frame" : `over ${mOpen.frames} frames, ${mOpen.largest} px in the largest`}, and ${r1.cov} px² of it lies under the dock`, "open", { shift, cover: r1.cov, legendFrames: mOpen.frames, legendLargest: mOpen.largest });
            await p.mouse.move(700, 880, { steps: 3 }); await sleep(1000);
            const r2 = await read();
            await shot(`1 s after the pointer leaves, the dock still open: the legend ${Math.round(Math.abs(r2.l[0] - r0.l[0]))} px from its place, ${r2.cov} px² under the dock`, (await isOpen(p, `[data-testid=${id}]`)) ? "open" : "folded", { shift2: Math.round(Math.abs(r2.l[0] - r0.l[0])), cover2: r2.cov });
            // the fold by a press outside, read on a dock held open: the pointer back on the plate (a linger that ran out
            // between the shot and the press would leave no fold to read), opened again if it had folded
            if (!(await isOpen(p, `[data-testid=${id}]`))) await openDock(p, `[data-testid=${id}]`, false);
            { const b = await p.locator(`[data-testid=${id}]`).first().boundingBox(); if (b) { await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(500); } }
            if (await isOpen(p, `[data-testid=${id}]`)) {
                const recFold = rec(1500); await started();
                await p.mouse.click(700, 880);
                const fFold = await recFold; const mFold = moves(fFold);
                meta.push({ set: "q14frames", row: id, scheme, phase: "fold", ...mFold, rows: fFold });
                await sleep(300);
                await shot(`folded again by a press outside: the legend moves back ${mFold.total} px, ${mFold.frames === 1 ? "all of it in one frame" : `over ${mFold.frames} frames, ${mFold.largest} px in the largest`}`, "folded", { legendFrames: mFold.frames, legendLargest: mFold.largest });
            }
        });
    }
    k = 0;
    if (want("q18") && LABEL === "build") {
        const HV = [["5 % (this build's in dark)", 5], ["6.5 % (this build's in light)", 6.5], ["8 %", 8], ["10 % (the current page's own step, for reference)", 10]];
        for (const [name, pct] of HV) for (const scheme of ["light", "dark"]) {
            const file = `${out}/q18.${LABEL}.${engine}.${k++}.png`;
            const css = `.glass-dock { --dock-control-hover-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${pct}%, transparent); }`;
            await cell({ w: 1440, scheme, url: "?c=dock-comp&page=nav&ground=field", css }, async (p) => {
                const hb = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const cur = d.querySelector("[aria-current]"); const home = [...d.querySelectorAll(".dock-tab-button")].find((c) => /home/i.test(c.textContent)); home.setAttribute("data-owner-hover", ""); cur.setAttribute("data-owner-current", ""); const b = home.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, cur: cur.textContent.trim() }; });
                await p.mouse.move(hb.x, hb.y - 40); await p.mouse.move(hb.x, hb.y, { steps: 3 }); await sleep(700);
                const r = await fillsOf(p, "[data-owner-hover]", "[data-owner-current]");
                await crop(p, DOCK, file);
                await push({ set: "q18", file, dock: DOCK, wanted: "open", pct, readings: r, label: `the pointer rests on Home; ${hb.cur} is the current page (its highlight 10 % of the text colour). Hover at ${name}: it stands ${r?.againstCurrent ?? "?"}:1 from the current page's highlight and ${r?.againstGround ?? "?"}:1 from the dock behind it; ${scheme}` });
            });
        }
    }
    k = 0;
    if (want("q19") && LABEL === "build") for (const scheme of ["light"]) {
        await cell({ w: 1440, scheme, url: "?c=dock-wi8&cell=w-g8" }, async (p) => {
            const D = "[data-testid=w-g8]";
            await openDock(p, D, false);
            await p.locator("[data-testid=w-g8-dialog]").click(); await sleep(700);
            // Open means reka's data-state="open": a closing dialog keeps its node (and checkVisibility) through its exit fade.
            const dlg = () => p.evaluate(() => document.querySelector("[data-testid=w-g8-dialog-content]")?.getAttribute("data-state") === "open");
            // RU-263 (M20): wait for the entry to finish (the title's opacity through its ancestors at 1), then label from the frame
            const titleAt = () => p.evaluate(() => { const t = document.querySelector("[data-testid=w-g8-dialog-content] h2, [data-testid=w-g8-dialog-content] [role=heading], [data-testid=w-g8-dialog-content] .dialog-title"); if (!t) return null; let o = 1; for (let n = t; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; const r = t.getBoundingClientRect(); return { eop: +o.toFixed(3), box: [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(1)), text: t.textContent.trim().slice(0, 40) }; });
            let ti = await titleAt(); for (let w8 = 0; w8 < 20 && ti && ti.eop < 0.999; w8++) { await sleep(50); ti = await titleAt(); }
            // RU-263: the crop is the union of the dialog's box and the dock's, 12 px around, inside the viewport (the stage's
            // own box cut the dialog, so the title never showed)
            const stage = await p.evaluate((d) => { const bs = [document.querySelector("[data-testid=w-g8-dialog-content]"), document.querySelector(d)].filter(Boolean).map((e) => e.getBoundingClientRect()); return [Math.max(0, Math.min(...bs.map((r) => r.left)) - 12), Math.max(0, Math.min(...bs.map((r) => r.top)) - 12), Math.min(innerWidth, Math.max(...bs.map((r) => r.right)) + 12), Math.min(innerHeight, Math.max(...bs.map((r) => r.bottom)) + 12)]; }, D);
            let f = `${out}/q19.${LABEL}.${engine}.${k++}.png`; await p.screenshot({ path: f, clip: { x: stage[0], y: stage[1], width: stage[2] - stage[0], height: stage[3] - stage[1] } });
            const inCrop = ti && ti.box[0] >= stage[0] - 1 && ti.box[1] >= stage[1] - 1 && ti.box[2] <= stage[2] + 1 && ti.box[3] <= stage[3] + 1;
            if (ti && ti.eop >= 0.999 && inCrop) await push({ set: "q19", file: f, dock: D, wanted: "open", first: true, title: ti, label: `a dialog opened from a dock button, its title ("${ti.text}") at full strength in the frame; the page behind it is dimmed and the dock is open; ${scheme}` });
            else meta.push({ set: "q19", file: f, refused: true, title: ti, why: ti ? (ti.eop < 0.999 ? `the title at ${ti.eop} through its ancestors` : "the title's box is not inside the crop") : "no title in the frame" });
            const t0 = Date.now();
            await p.mouse.click(60, 60); await sleep(250);
            const open1 = await isOpen(p, D), d1 = await dlg();
            f = `${out}/q19.${LABEL}.${engine}.${k++}.png`; await stageShot(p, f);
            await push({ set: "q19", file: f, dock: D, wanted: open1 ? "open" : "folded", dialogOpen: d1, dockOpen: open1, label: `a quarter second after a press on the dimmed page: the dialog ${d1 ? "is still open" : "has closed"}, the dock ${open1 ? "stays open" : "has folded"}; ${scheme}` });
            await p.mouse.move(700, 880, { steps: 2 });
            const ms = await waitFold(p, D, 14000);
            const landed = ms === null ? null : await (async () => { const t1 = Date.now(); while (Date.now() - t1 < 2000) { if (!(await p.evaluate((d) => document.querySelector(d)?.hasAttribute("data-morphing"), D))) return Date.now() - t0; await sleep(50); } return null; })();
            await sleep(120);
            f = `${out}/q19.${LABEL}.${engine}.${k++}.png`; await stageShot(p, f);
            await push({ set: "q19", file: f, dock: D, wanted: ms !== null ? "folded" : null, foldMs: ms === null ? null : Date.now() - t0, landedMs: landed, label: ms !== null ? `the dock has folded by itself and landed, ${((landed ?? Date.now() - t0) / 1000).toFixed(1)} s after that press (its usual pause, then the fold); ${scheme}` : `the dock had not folded 14 s after that press; ${scheme}` });
        });
        await cell({ w: 1440, scheme, url: "?c=dock-wi8&cell=w-g8" }, async (p) => {
            const D = "[data-testid=w-g8]";
            await openDock(p, D, false);
            await p.locator("[data-testid=w-g8-menu]").click(); await sleep(600);
            const menu = () => p.evaluate(() => document.querySelector("[data-testid=w-g8-menu-content]")?.getAttribute("data-state") === "open");
            let f = `${out}/q19.${LABEL}.${engine}.${k++}.png`; await stageShot(p, f);
            await push({ set: "q19", file: f, dock: D, wanted: "open", label: `beside it, a menu opened from a dock button; ${scheme}` });
            await p.mouse.click(60, 60); await sleep(250);
            const open1 = await isOpen(p, D), m1 = await menu();
            f = `${out}/q19.${LABEL}.${engine}.${k++}.png`; await stageShot(p, f);
            await push({ set: "q19", file: f, dock: D, wanted: open1 ? "open" : "folded", label: `a quarter second after a press outside the menu: the menu ${m1 ? "is still open" : "has closed"} and the dock ${open1 ? "is still open" : "has folded with it"}; ${scheme}` });
        });
    }
    k = 0;
    if (want("q5") && LABEL === "build" && engine === "chromium") for (const id of ["w-card", "w-roundf", "w-pill"]) {
        await cell({ w: 1440, scheme: "light", url: `?c=dock-wi8&cell=${id}` }, async (p) => {
            const D = `[data-testid=${id}]`;
            const corner = () => p.evaluate((d) => { const pl = document.querySelector(d)?.querySelector(".dock-plate"); if (!pl) return null; const r = pl.getBoundingClientRect(); const cs = getComputedStyle(pl); const rad = cs.borderTopLeftRadius.endsWith("%") ? (parseFloat(cs.borderTopLeftRadius) / 100) * Math.min(r.width, r.height) : parseFloat(cs.borderTopLeftRadius); return { w: Math.round(r.width), h: Math.round(r.height), corner: Math.round(Math.min(rad, r.width / 2, r.height / 2)) }; }, D);
            await p.mouse.move(2, 880); await sleep(500);
            let c = await corner(); let f = `${out}/q5.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 24);
            await push({ set: "q5", file: f, dock: D, wanted: "folded", label: `a ${({ "w-card": "card", "w-roundf": "rounded dock with a face (one icon)", "w-pill": "pill" })[id]}${id === "w-roundf" ? "" : " dock"} folded: ${c.w} by ${c.h} px, its corner ${c.corner} px` });
            await openDock(p, D, false); await sleep(900);
            c = await corner(); f = `${out}/q5.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 24);
            await push({ set: "q5", file: f, dock: D, wanted: "open", label: `the same dock open: ${c.w} by ${c.h} px, its corner ${c.corner} px` });
        });
    }
    k = 0;
    if (want("q23") && LABEL === "build") {
        // RU-132: 5 % beside 6.5 % in light, per dock, on the warm field
        // RU-305 (R2, M9): the grid-light frame joins the set (nav on the white grid page, light), so the owner sees any
        // figure he is told; its label is read from the frame's pixels as the others are
        for (const [page, gr] of [["nav", "field"], ["action-row", "field"], ["canvas-tools", "field"], ["dials", "field"], ["nav", "grid"]]) for (const [name, pct] of [["5 %", 5], ["6.5 % (this build's in light)", 6.5]]) {
            const file = `${out}/q23.${LABEL}.${engine}.${k++}.png`;
            const css = `.glass-dock { --dock-control-hover-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${pct}%, transparent); }`;
            await cell({ w: 1440, scheme: "light", url: `?c=dock-comp&page=${page}&ground=${gr}`, css }, async (p) => {
                await openDock(p, DOCK, false);
                // RU-201: canvas tools' Grid and Draw are toggles, both on; Draw is pressed off so one seat is current
                if (page === "canvas-tools") { await p.evaluate(() => { const b = document.querySelector("[data-story-stage] .glass-dock [aria-label=Draw][aria-pressed=true]"); if (b) b.click(); }); await sleep(500); }
                // ink9's current mark (MARK_SEL) and the seat beside it, as ink9's hover cell takes them
                const hb = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const seats = [...d.querySelectorAll(".dock-tab-button, .dock-icon-button, .segmented-tab, [role='tab']")].filter((e) => e.getBoundingClientRect().width > 0); const isCur = (e) => e.matches("[aria-current='page'], [aria-current='true'], [aria-pressed='true'], [aria-selected='true'], [data-active]:not([data-active='false'])"); const i = seats.findIndex(isCur); const cur = seats[i]; const other = [seats[i + 1], seats[i - 1]].find((e) => e && !isCur(e)); if (!cur || !other) return null; other.setAttribute("data-owner-hover", ""); cur.setAttribute("data-owner-current", ""); const r = other.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, cur: (cur.getAttribute("aria-label") || cur.textContent).trim().slice(0, 16), hov: (other.getAttribute("aria-label") || other.textContent).trim().slice(0, 16) }; });
                if (!hb) { await push({ set: "q23", page, pct, label: `${page}: no current seat with a resting seat beside it` }); return; }
                await p.mouse.move(hb.x, hb.y - 40); await p.mouse.move(hb.x, hb.y, { steps: 3 }); await sleep(700);
                const r = await fillsOf(p, "[data-owner-hover]", "[data-owner-current]");
                await crop(p, DOCK, file);
                await push({ set: "q23", file, dock: DOCK, wanted: "open", pct, page, readings: r, ground: gr, label: `${page}${gr === "grid" ? " on the white grid page" : ""}: the pointer rests on ${hb.hov}; ${hb.cur} is current. Hover at ${name}: it stands ${r?.againstCurrent ?? "?"}:1 from the current highlight and ${r?.againstGround ?? "?"}:1 from the dock behind it; light` });
            });
        }
    }
    k = 0;
    if (want("q23z") && LABEL === "build") {
        // RU-201, question 24: Grid and the pencil, each hovered and current, cropped tight so the strip enlarges them
        for (const seat of ["Grid", "Draw"]) for (const state of ["hovered", "current"]) {
            const file = `${out}/q23z.${LABEL}.${engine}.${k++}.png`;
            await cell({ w: 1440, scheme: "light", url: `?c=dock-comp&page=canvas-tools&ground=field` }, async (p) => {
                await openDock(p, DOCK, false);
                // one current seat: Grid current, or Draw current with Grid pressed off
                await p.evaluate(([s, st]) => { const d = document.querySelector("[data-story-stage] .glass-dock"); const g = d.querySelector("[aria-label=Grid]"), w = d.querySelector("[aria-label=Draw]"); const on = (e) => e?.getAttribute("aria-pressed") === "true" || e?.matches("[aria-current]:not([aria-current=false]), [data-active]"); if (st === "current") { if (s === "Grid" && on(w)) w.click(); if (s === "Draw" && on(g)) g.click(); if (s === "Draw" && !on(w)) w.click(); } else { if (on(g)) g.click(); if (on(w)) w.click(); } }, [seat, state]);
                await sleep(500);
                const b = await p.locator(`[data-story-stage] .glass-dock [aria-label=${seat}]`).first().boundingBox();
                if (state === "hovered" && b) { await p.mouse.move(b.x + b.width / 2, b.y - 40); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(700); }
                else await p.mouse.move(4, 4);
                await crop(p, `[data-story-stage] .glass-dock [aria-label=${seat}]`, file, 6, true);
                await push({ set: "q23z", file, dock: DOCK, wanted: "open", seat, state, label: `${seat === "Draw" ? "the pencil (Draw)" : "the grid"} ${state}, enlarged: its fill is the whole button, a 40 px disc around its 36 px icon; light` });
            });
        }
    }

    k = 0;
    if (want("q23zpair") && LABEL === "build") {
        // RU-317: one frame, Layers hovered beside Grid current on canvas tools, light, the hover at 6.5 % and at 5 %; the
        // label prints the hover's and the current's steps against each other and against the dock, from the frame's pixels
        for (const [name, pct] of [["6.5 % (this build's in light)", 6.5], ["5 %", 5]]) {
            const file = `${out}/q23zpair.${LABEL}.${engine}.${k++}.png`;
            const css = `.glass-dock { --dock-control-hover-bg: color-mix(in oklab, var(--dock-fg-on-aurora, var(--foreground)) ${pct}%, transparent); }`;
            await cell({ w: 1440, scheme: "light", url: `?c=dock-comp&page=canvas-tools&ground=field`, css }, async (p) => {
                await openDock(p, DOCK, false);
                await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const w = d.querySelector("[aria-label=Draw][aria-pressed=true]"); if (w) w.click(); const g = d.querySelector("[aria-label=Grid]"); if (g && g.getAttribute("aria-pressed") !== "true") g.click(); });
                await sleep(500);
                await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); d.querySelector("[aria-label=Grid]")?.setAttribute("data-owner-current", ""); d.querySelector("[aria-label=Layers]")?.setAttribute("data-owner-hover", ""); });
                const b = await p.locator("[data-story-stage] .glass-dock [aria-label=Layers]").first().boundingBox();
                if (!b) { await push({ set: "q23zpair", pct, label: "no Layers seat on canvas tools" }); return; }
                await p.mouse.move(b.x + b.width / 2, b.y - 40); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await sleep(700);
                const r = await fillsOf(p, "[data-owner-hover]", "[data-owner-current]");
                const box = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const rs = ["Layers", "Grid"].map((l) => d.querySelector(`[aria-label=${l}]`)?.getBoundingClientRect()).filter(Boolean); const l = Math.min(...rs.map((q) => q.left)), t = Math.min(...rs.map((q) => q.top)), rr = Math.max(...rs.map((q) => q.right)), bb = Math.max(...rs.map((q) => q.bottom)); return { x: l - 8, y: t - 8, width: rr - l + 16, height: bb - t + 16 }; });
                await p.screenshot({ path: file, clip: box });
                await push({ set: "q23zpair", file, dock: DOCK, wanted: "open", pct, readings: r, label: `Layers hovered beside Grid, the current tool, in light, the hover at ${name}: the hover stands ${r?.againstCurrent ?? "?"}:1 from the current highlight and ${r?.againstGround ?? "?"}:1 from the dock; the grid's square icon covers most of its disc` });
            });
        }
    }
    k = 0;
    if (want("q29") && LABEL === "build") {
        // RU-265: question 29's pair, the films' composition (atlas's production header, its lift) at four moments,
        // light and dark; its first half is q14's set (the dock left in a row with no lift)
        for (const scheme of ["light", "dark"]) {
            await cell({ w: 1440, scheme, url: "?c=dock-wi8&cell=w-films" }, async (p) => {
                const D = "[data-testid=w-films]", ROW = "[data-testid=w-films-row]";
                await p.mouse.move(4, 4); await sleep(900);
                const shot = async (moment) => { const f = `${out}/q29.${LABEL}.${engine}.${k++}.png`; await crop(p, ROW, f, 16); await push({ set: "q29", file: f, dock: D, scheme, moment, label: `atlas's figure header as production builds it, its dock lifting out of the row, ${moment}; ${scheme}` }); };
                await shot("folded");
                const b = await p.locator(D).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(900);
                await shot("open");
                await p.mouse.move(4, 4); await sleep(1000);
                await shot("1 s after the pointer leaves");
                await p.mouse.click(4, 4); await sleep(900);
                await shot("folded by a press outside");
            });
        }
    }
    k = 0;
    if (want("q24") && LABEL === "build") {
        // RU-212: the folded vertical dock's disc beside the folded pill's
        for (const id of ["w-vert", "w-pill"]) for (const scheme of ["light", "dark"]) {
            const file = `${out}/q24.${LABEL}.${engine}.${k++}.png`;
            await cell({ w: 1440, scheme, url: `?c=dock-wi8&cell=${id}` }, async (p) => {
                await p.mouse.move(4, 4); await sleep(900);
                const D = `[data-testid=${id}]`;
                const g = await p.evaluate((d) => { const e = document.querySelector(d); const pl = e.querySelector(".dock-plate") ?? e; const r = pl.getBoundingClientRect(); const gl = e.querySelector(".dock-layer--summary svg")?.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), glyph: gl ? Math.round(gl.width) : null }; }, D);
                await crop(p, D, file, 16);
                await push({ set: "q24", file, dock: D, wanted: "folded", label: `${id === "w-vert" ? "a folded vertical dock" : "a folded horizontal dock"}: a ${g.w} by ${g.h} px disc, its icon ${g.glyph} px (${g.glyph && g.w ? (g.glyph / g.w).toFixed(2) : "?"} of it); ${scheme}` });
            });
        }
    }
    k = 0;
    if (want("q25") && LABEL === "build") {
        // RU-126, choice 37: the build's form and a full stadium with its content padded in, on w-tall and w-xf's two-line face
        for (const [id, url, face] of [["w-tall", "?c=dock-wi8&cell=w-tall", "a dock with a tall row"], ["w-xf", "?c=dock-wi8&cell=w-xf", "a crossfading dock at its two-line face"]]) for (const form of ["build", "stadium"]) {
            await cell({ w: 1440, scheme: "light", url }, async (p) => {
                const D = `[data-testid=${id}]`;
                if (id === "w-xf") { await p.locator("[data-testid=w-xf-assets]").click(); await sleep(900); }
                else { await openDock(p, D, false); await sleep(900); }
                const geo = () => p.evaluate((d) => { const e = document.querySelector(d), pl = e.querySelector(".dock-plate") ?? e; const r = pl.getBoundingClientRect(); const cs = getComputedStyle(pl); const rad = parseFloat(cs.borderTopLeftRadius); return { w: Math.round(r.width), h: Math.round(r.height), corner: Math.round(Math.min(rad, r.height / 2, r.width / 2)), pad: parseFloat(getComputedStyle(e).paddingInlineStart) }; }, D);
                let g = await geo();
                if (form === "stadium") {
                    const one = g.corner;
                    await p.evaluate(({ d, h, one, pad }) => { const e = document.querySelector(d); e.style.setProperty("--dock-cap-rest", `${h / 2}px`); e.style.setProperty("--dock-cap-cut", `${h / 2}px`); e.style.paddingInline = `${pad + (h / 2 - one)}px`; }, { d: D, h: g.h, one, pad: g.pad });
                    await sleep(900); g = await geo();
                }
                const f = `${out}/q25.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 14);
                // RU-264 (M14): the label reads the corner it shows, against half its cross and against the one-row corner
                const oneRow = await p.evaluate((d) => { const e = document.querySelector(d); const probe = document.createElement("div"); probe.style.cssText = "position:absolute;visibility:hidden;inline-size:min(var(--radius-dock), calc(var(--dock-cross) / 2))"; e.appendChild(probe); const v = probe.getBoundingClientRect().width; probe.remove(); return v; }, D);
                const kind = Math.abs(g.corner - g.h / 2) <= 0.5 ? "a full capsule" : Math.abs(g.corner - oneRow) <= 0.5 ? `a one-row corner, ${g.corner} px` : `a corner of ${g.corner} px`;
                await push({ set: "q25", file: f, dock: D, wanted: "open", form, corner: g.corner, oneRow: +oneRow.toFixed(2), kind, label: `${face}${form === "build" ? ", as this build rests it" : ", drawn as a full stadium"}: ${g.w} by ${g.h} px, ${kind}` });
                if (false) await push({ set: "q25", file: f, dock: D, wanted: "open", form, corner: g.corner, label: form === "build" ? `${face}, as this build rests it: ${g.w} by ${g.h} px, its corner ${g.corner} px, a one-row dock's corner (choice 37's default)` : `the same dock as a full stadium: ${g.w} by ${g.h} px, its corner ${g.corner} px, half its height, the content padded in at each end (choice 37's other way)` });
            });
        }
    }
    k = 0;
    if (want("q20") && LABEL === "build") for (const scheme of ["light"]) {
        await cell({ w: 1440, scheme, url: "?c=dock-wi8&cell=w-ctl" }, async (p) => {
            const D = "[data-testid=w-ctl]";
            await p.mouse.move(700, 450); await sleep(1500);
            const n = await p.evaluate((s) => document.querySelectorAll(`${s} .dock-run .dock-icon-button`).length, D);
            let f = `${out}/q20.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 40, true);
            await push({ set: "q20", file: f, dock: D, wanted: "folded", label: `a figure's controls dock with ${n} controls on a desktop (1440 px): at rest it is folded to one round button; ${scheme}` });
            await openDock(p, D, false); await sleep(500);
            f = `${out}/q20.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 40, true);
            await push({ set: "q20", file: f, dock: D, wanted: "open", label: `the pointer on it: it opens to its ${n} controls; ${scheme}` });
            const t0 = Date.now();
            await p.mouse.move(700, 450, { steps: 3 });
            const ms = await waitFold(p, D, 10000);
            await sleep(900); // the fold's travel lands before the frame (the class changes at its start)
            f = `${out}/q20.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 40, true);
            await push({ set: "q20", file: f, dock: D, wanted: ms !== null ? "folded" : null, foldMs: ms, label: ms !== null ? `the pointer gone: it folds again after ${(ms / 1000).toFixed(1)} s; ${scheme}` : `the pointer gone: still open after 10 s; ${scheme}` });
        });
        await cell({ w: 390, scheme, url: "?c=dock-wi8&cell=w-ctl", coarse: true }, async (p) => {
            const D = "[data-testid=w-ctl]";
            await sleep(1500);
            const f = `${out}/q20.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 40, true);
            await push({ set: "q20", file: f, dock: D, wanted: "folded", label: `the same dock on a phone (390 px): folded at rest as well; ${scheme}` });
        });
        await cell({ w: 1440, scheme, url: "?c=dock-wi8&cell=w-ctl1" }, async (p) => {
            const D = "[data-testid=w-ctl1]";
            await p.mouse.move(700, 450); await sleep(1500);
            const f = `${out}/q20.${LABEL}.${engine}.${k++}.png`; await crop(p, D, f, 40, true);
            await push({ set: "q20", file: f, dock: D, wanted: "open", label: `a controls dock with one control (the theme button): it is that button, never folded; ${scheme}` });
        });
    }
    k = 0;
    if (want("q21") && LABEL !== "proto") {
        const who = LABEL === "today" ? "today's dock (11.0.2)" : "this build";
        for (const [page, ground, gname] of [["nav", "field", "the warm figure page"], ["nav", "grid", "the dark grid page"], ["dials", "field", "the warm figure page"]]) {
            await cell({ w: 1440, scheme: "dark", url: `?c=dock-comp&page=${page}&ground=${ground}` }, async (p) => {
                const sel = await p.evaluate(() => { const d = document.querySelector("[data-story-stage] .glass-dock"); const cur = d.querySelector("[aria-current], [aria-pressed='true'], [aria-selected='true'], [data-state='on'], [data-state='active']"); if (!cur) return null; cur.setAttribute("data-owner-current", ""); const other = [...d.querySelectorAll("button, [role=tab], [role=radio]")].find((b) => b !== cur && !b.contains(cur) && !cur.contains(b) && b.getBoundingClientRect().width > 8); other?.setAttribute("data-owner-hover", ""); return { cur: (cur.getAttribute("aria-label") || cur.textContent).trim().slice(0, 20) }; });
                await p.mouse.move(2, 880); await sleep(600);
                const r = sel ? await fillsOf(p, "[data-owner-hover]", "[data-owner-current]") : null;
                const f = `${out}/q21.${LABEL}.${engine}.${k++}.png`; await crop(p, DOCK, f);
                await push({ set: "q21", file: f, dock: DOCK, wanted: "open", readings: r, who, page, ground, label: `${who}, dark, on ${gname}: the selected ${sel?.cur ?? "?"}; its words read ${r?.wordsOnCurrent ?? "?"}:1 on its highlight (4.5:1 is the floor for words), and the highlight stands ${r?.currentAgainstGround ?? "?"}:1 off the dock behind it; dark` });
            });
        }
    }
    if (want("scroll") && LABEL === "build") {
        const res = [];
        for (const page of ["nav", "pill"]) for (const scheme of ["light", "dark"]) for (const ground of ["grid", "field", "daraksha"]) await cell({ w: 390, scheme, url: `?c=dock-comp&page=${page}&ground=${ground}`, coarse: true }, async (p) => {
            const v = await p.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
            res.push({ page, ground, scheme, ...v, overflows: v.scrollWidth > v.clientWidth });
        });
        meta.push({ set: "scroll", readings: res });
        console.log("scroll", JSON.stringify(res.map((r) => `${r.page} ${r.ground} ${r.scheme} ${r.scrollWidth}/${r.clientWidth}`)));
    }
} finally {
    if (browser) await browser.close();
    const f = `${out}/owner12.${LABEL}.${engine}.json`;
    let prev = []; try { prev = JSON.parse(readFileSync(f, "utf8")); } catch {}
    const keep = ONLY ? prev.filter((m) => !ONLY.split(",").includes(m.set)) : [];
    writeFileSync(f, JSON.stringify([...keep, ...meta], null, 1));
    console.log(`owner10 frames ${engine} ${LABEL}: ${meta.length}`);
}
