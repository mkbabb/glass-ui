// c8-probe.mjs (round 8 build seat): the round-7 critic's c7-probe.mjs with the scrim read on every
// frame (`scrim`: each frame's time and the scrim's opacity) and a summary of it (`scrimRead`): while
// open, its largest one-frame step and every fall; from a close, its frames down and whether the
// plate is gone the frame the scrim reaches 0; for collapse, the plate's first visible frame after
// the body comes back, as a share of the way from the opener. The cells are c7-probe.mjs's.
// c7-probe.mjs (round 7 critic): the held plate's edges (M-4, R6-3's cure), on ?am=c7-zero.
//   node c8-probe.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [cells]
// Cells (each also with -rm, under prefers-reduced-motion):
//   closeheld   open with no body; Escape at 150 ms; the body renders at 400 ms, after the close
//   reopenheld  open with no body; Escape at 100 ms; reopen at 200 ms; the body at 500 ms; rest; Escape
//   scrimhold   open with no body; the body at 1,200 ms; rest; Escape (the scrim and focus while held)
//   collapse    open with the body; the body goes at 150 ms and comes back at 450 ms; rest; Escape
//   secondpress open with no body; at 600 ms the pointer presses the opener again, as a reader
//               who saw nothing happen would; the body at 1,200 ms (what the press reached, and
//               whether the dialog is still open)
// Every frame is read after its rendering update (a task posted from its callback): the plate's
// rect and opacity, the scrim's opacity, whether focus is inside the plate, and leave-finished's
// count. One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const base = ["closeheld", "reopenheld", "scrimhold", "collapse", "secondpress"];
const cells = cellArg ? cellArg.split(",") : [...base, ...base.map((c) => `${c}-rm`)];
const launcher = engine === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SAMPLER = `(() => {
  window.__cs = []; window.__cOn = true; let fc = 0;
  const read = (ft, n) => {
    const el = document.querySelector('[data-slot="dialog-content"]');
    const sc = document.querySelector('.bg-overlay-scrim');
    const so = sc ? Number(getComputedStyle(sc).opacity) : null;
    const leaves = window.__c7Leaves ?? 0;
    if (!el) { window.__cs.push({ ft, n, t: performance.now(), gone: true, so, leaves }); return; }
    const r = el.getBoundingClientRect();
    const a = document.activeElement;
    window.__cs.push({ ft, n, t: performance.now(), x: r.x, y: r.y, w: r.width, h: r.height, o: Number(getComputedStyle(el).opacity), so, leaves, focusIn: !!(a && el.contains(a)) });
  };
  const loop = (ft) => { const n = ++fc; setTimeout(() => read(ft, n), 0); if (window.__cOn) requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})()`;

const click = (page) => page.evaluate(() => document.getElementById("opener").click());
const body = (page, v) => page.evaluate((x) => window.__c7Body(x), v);
const mark = (page, label) => page.evaluate((l) => { (window.__cm ??= []).push([l, performance.now()]); }, label);
async function rest(page, ms = 4000) {
    const t0 = Date.now();
    for (;;) {
        await sleep(200);
        const ok = await page.evaluate(() => {
            const l = window.__cs.filter((s) => !s.gone && s.h >= 1).slice(-10);
            if (l.length < 10) return false;
            const z = l.at(-1);
            return z.o > 0.99 && l.every((s) => Math.abs(s.x - z.x) <= 0.5 && Math.abs(s.y - z.y) <= 0.5 && Math.abs(s.w - z.w) <= 0.5 && Math.abs(s.h - z.h) <= 0.5 && Math.abs(s.o - z.o) <= 0.002);
        });
        if (ok || Date.now() - t0 > ms) return ok;
    }
}

async function run(browser, port, cell) {
    const reduced = cell.endsWith("-rm");
    const kind = cell.replace(/-rm$/, "");
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://127.0.0.1:${port}/?am=c7-zero&body0=${kind === "collapse" ? 1 : 0}&ox=40&oy=60`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        const opener = await page.evaluate(() => { const r = document.getElementById("opener").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
        await page.evaluate(SAMPLER);
        await sleep(100);
        await mark(page, "open"); await click(page);
        let rested = null;
        if (kind === "closeheld") {
            await sleep(150); await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(250); await mark(page, "body"); await body(page, true);
            await sleep(900);
        } else if (kind === "reopenheld") {
            await sleep(100); await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(100); await mark(page, "reopen"); await click(page);
            await sleep(300); await mark(page, "body"); await body(page, true);
            rested = await rest(page);
            await mark(page, "escape2"); await page.keyboard.press("Escape");
            await sleep(900);
        } else if (kind === "scrimhold") {
            await sleep(1200); await mark(page, "body"); await body(page, true);
            rested = await rest(page);
            await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(900);
        } else if (kind === "secondpress") {
            await sleep(600);
            const hit = await page.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); return e ? (e.id || e.className || e.tagName).toString().slice(0, 80) : null; }, { x: opener.x + opener.w / 2, y: opener.y + opener.h / 2 });
            await mark(page, "press"); await page.mouse.click(opener.x + opener.w / 2, opener.y + opener.h / 2);
            await sleep(600); await mark(page, "body"); await body(page, true);
            await sleep(1200);
            const still = await page.evaluate(() => !!document.querySelector('[data-slot="dialog-content"][data-state="open"]'));
            await page.evaluate((h) => { window.__cHit = h; }, hit);
            await page.evaluate((v) => { window.__cStill = v; }, still);
            if (still) { await mark(page, "escape"); await page.keyboard.press("Escape"); await sleep(900); }
        } else if (kind === "collapse") {
            await sleep(150); await mark(page, "bodyoff"); await body(page, false);
            await sleep(300); await mark(page, "bodyon"); await body(page, true);
            rested = await rest(page);
            await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(900);
        }
        const { samples, marks, leaves, hit, still } = await page.evaluate(() => { window.__cOn = false; return { samples: window.__cs, marks: window.__cm, leaves: window.__c7Leaves, hit: window.__cHit ?? null, still: window.__cStill ?? null }; });
        return { ...summarize({ cell, reduced, opener, samples: samples.sort((a, b) => a.n - b.n), marks, leaves, rested, errors }), pressHit: hit, openAfterPress: still };
    } finally {
        await context.close();
    }
}

function summarize({ cell, reduced, opener, samples, marks, leaves, rested, errors }) {
    const t0 = marks[0][1];
    const at = Object.fromEntries(marks.map(([l, t]) => [l, Math.round(t - t0)]));
    const visible = (s) => !s.gone && s.h >= 1 && s.o > 0.002;
    const cx = (s) => s.x + s.w / 2, cy = (s) => s.y + s.h / 2;
    const ocx = opener.x + opener.w / 2, ocy = opener.y + opener.h / 2;
    const live = samples.filter((s) => s.t >= t0);
    const lastBox = [...live].reverse().find((s) => !s.gone && s.h >= 1 && s.o > 0.99);
    const travel = lastBox ? Math.hypot(cx(lastBox) - ocx, cy(lastBox) - ocy) : null;
    const firstVis = live.find(visible);
    let prev = null;
    const steps = [];
    for (const s of live) {
        const cur = visible(s) ? s : null;
        if (cur && prev) steps.push({ at: Math.round(s.t - t0), ms: +(s.ft - prev.ft).toFixed(1), dc: +Math.hypot(cx(cur) - cx(prev), cy(cur) - cy(prev)).toFixed(1), dw: +Math.abs(cur.w - prev.w).toFixed(1), dh: +Math.abs(cur.h - prev.h).toFixed(1), dop: +Math.abs(cur.o - prev.o).toFixed(3) });
        prev = cur;
    }
    const big = (k) => steps.reduce((m, s) => (s[k] > (m?.[k] ?? -1) ? s : m), null);
    const window_ = (from, to) => live.filter((s) => s.t - t0 >= from && s.t - t0 < to);
    const held = cell.startsWith("scrimhold") || cell.startsWith("secondpress") ? window_(50, at.press ?? at.body ?? 0) : [];
    return {
        cell, reduced, at, rested, leaves, errors, travel: travel && +travel.toFixed(1),
        visibleFrames: live.filter(visible).length,
        firstVisible: firstVis && { at: Math.round(firstVis.t - t0), o: +firstVis.o.toFixed(3), w: +firstVis.w.toFixed(1), h: +firstVis.h.toFixed(1), ofTravel: travel ? +(Math.hypot(cx(firstVis) - ocx, cy(firstVis) - ocy) / travel).toFixed(3) : null },
        largestCentreStep: big("dc"), largestHeightStep: big("dh"), largestOpacityStep: big("dop"),
        held: held.length ? { frames: held.length, scrimMax: Math.max(...held.map((s) => s.so ?? 0)), plateMaxOpacity: Math.max(...held.map((s) => (s.gone ? 0 : s.o))), focusInPlate: held.filter((s) => s.focusIn).length } : null,
        scrimRead: scrimRead(live, at, t0, visible, cx, cy, ocx, ocy, travel),
        scrim: live.map((s) => [Math.round(s.t - t0), s.so == null ? null : +s.so.toFixed(4)]),
        leaveTimeline: live.filter((s, i, a) => i > 0 && s.leaves !== a[i - 1].leaves).map((s) => [Math.round(s.t - t0), s.leaves]),
        scrimSeries: live.filter((_, i) => i % 3 === 0).map((s) => [Math.round(s.t - t0), s.so == null ? null : +s.so.toFixed(3)]),
        series: live.map((s) => (s.gone ? [Math.round(s.t - t0), "gone"] : [Math.round(s.t - t0), +cx(s).toFixed(1), +cy(s).toFixed(1), +s.w.toFixed(1), +s.h.toFixed(1), +s.o.toFixed(3)])),
    };
}

function scrimRead(live, at, t0, visible, cx, cy, ocx, ocy, travel) {
    const close = Math.min(...["escape", "escape2", "press"].map((k) => at[k] ?? Infinity));
    const opened = live.filter((s) => s.t - t0 < close);
    let maxStep = 0, falls = [];
    for (let i = 1; i < opened.length; i++) {
        const a = opened[i - 1].so ?? 0, b = opened[i].so ?? 0;
        maxStep = Math.max(maxStep, Math.abs(b - a));
        if (b < a - 0.002) falls.push([Math.round(opened[i].t - t0), +(a - b).toFixed(4)]);
    }
    const firstAt = (v) => { const s = opened.find((x) => (x.so ?? 0) >= v); return s ? Math.round(s.t - t0) : null; };
    const out = { maxStepOpen: +maxStep.toFixed(4), fallsOpen: falls.slice(0, 8), fallCount: falls.length, first01: firstAt(0.01), at50: firstAt(0.5), at99: firstAt(0.99) };
    if (Number.isFinite(close)) {
        const after = live.filter((s) => s.t - t0 >= close);
        let rises = 0, prev = null, zeroAt = null, plateAtZero = null, maxDown = 0;
        for (const s of after) {
            const v = s.so;
            if (prev != null && v != null && v > prev + 0.002) rises++;
            if (prev != null && v != null) maxDown = Math.max(maxDown, prev - v);
            if (zeroAt == null && (v == null || v <= 0.002)) { zeroAt = Math.round(s.t - t0); plateAtZero = s.gone ? "gone" : +s.o.toFixed(3); }
            if (v != null) prev = v;
        }
        out.close = { from: Math.round(close), scrimAtClose: after[0]?.so ?? null, risesAfterClose: rises, maxOneFrameFall: +maxDown.toFixed(4), scrimGoneAt: zeroAt, plateThen: plateAtZero, plateMaxOpacityAfter: Math.max(0, ...after.filter((s) => !s.gone).map((s) => s.o)) };
    }
    if (at.bodyon != null) {
        const off = live.filter((s) => s.t - t0 >= at.bodyoff && s.t - t0 < at.bodyon);
        const back = live.filter((s) => s.t - t0 >= at.bodyon);
        const fv = back.find(visible);
        out.collapse = {
            plateMaxOpacityWhileGone: Math.max(0, ...off.filter((s) => !s.gone && s.h >= 1).map((s) => s.o)),
            scrimMinWhileGone: Math.min(...off.map((s) => s.so ?? 0)),
            firstBack: fv && { at: Math.round(fv.t - t0), o: +fv.o.toFixed(3), w: +fv.w.toFixed(1), h: +fv.h.toFixed(1), ofTravel: travel ? +(Math.hypot(cx(fv) - ocx, cy(fv) - ocy) / travel).toFixed(3) : null },
        };
    }
    return out;
}

const result = { engine, cells: {} };
const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const [tree, port] of Object.entries(trees)) {
        for (const cell of cells) {
            const key = `${cell}@${tree}`;
            try {
                const r = await run(browser, port, cell);
                result.cells[key] = r;
                console.log(key, JSON.stringify({ pressHit: r.pressHit, openAfterPress: r.openAfterPress, visibleFrames: r.visibleFrames, firstVisible: r.firstVisible, leaves: r.leaves, held: r.held, largestCentreStep: r.largestCentreStep, largestHeightStep: r.largestHeightStep, largestOpacityStep: r.largestOpacityStep, errors: r.errors.length }));
            } catch (err) {
                result.cells[key] = { error: String(err?.stack ?? err) };
                console.log(key, "ERROR", String(err));
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result));
    console.log("wrote", out);
}
