// r9-late.mjs (round 9): the round-8 critic's c8c-probe.mjs, unchanged in what it reads, with the
// page's scheme recorded: whether the root carries glass's `.dark` class (the round-9 page follows
// the context's colour scheme), the page's and the scrim's colours, and the rested plate's
// background. The late plate's scrim when the body lands while the scrim is still coming in, on
// ?am=c7-zero (a plate with no padding, border or gap, whose body the probe renders).
//   node r9-late.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [cells]
// Cells (each also with -rm under prefers-reduced-motion, and -dark with colorScheme dark):
//   lateN      open with no body; the body renders N ms after the press (N = 120, 170, 220); rest;
//              Escape. Read on every frame after its rendering update: the scrim's opacity and the
//              plate's rect and opacity.
//   scrimhold  as c7-probe's: no body for 1,200 ms, then the body; rest; Escape.
//   closeheld  as c7-probe's: Escape at 150 ms, the body at 400 ms.
// The summary per cell: the scrim's longest stall while open (consecutive frames over which it moves
// by no more than 0.002 while it is between 0.03 and 0.97), with its value, its first frame and how
// long it lasts (to the first frame that moves); its largest one-frame step and every fall while
// open; when it reaches 0.5 and 0.99; the plate's first visible frame and its share of the way from
// the opener. One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const base = ["late120", "late170", "late220"];
const cells = cellArg ? cellArg.split(",") : [...base, ...base.map((c) => `${c}-rm`)];
const launcher = engine === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SAMPLER = `(() => {
  window.__cs = []; window.__cOn = true; let fc = 0;
  const read = (ft, n) => {
    const el = document.querySelector('[data-slot="dialog-content"]');
    const sc = document.querySelector('.bg-overlay-scrim');
    const scs = sc ? getComputedStyle(sc) : null;
    const so = scs ? Number(scs.opacity) : null;
    const sbg = scs ? scs.backgroundColor : null;
    const leaves = window.__c7Leaves ?? 0;
    if (!el) { window.__cs.push({ ft, n, t: performance.now(), gone: true, so, sbg, leaves }); return; }
    const r = el.getBoundingClientRect();
    const a = document.activeElement;
    window.__cs.push({ ft, n, t: performance.now(), x: r.x, y: r.y, w: r.width, h: r.height, o: Number(getComputedStyle(el).opacity), so, sbg, leaves, focusIn: !!(a && el.contains(a)) });
  };
  const loop = (ft) => { const n = ++fc; setTimeout(() => read(ft, n), 0); if (window.__cOn) requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})()`;

const click = (page) => page.evaluate(() => document.getElementById("opener").click());
const body = (page, v) => page.evaluate((x) => window.__c7Body(x), v);
const mark = (page, label) => page.evaluate((l) => { (window.__cm ??= []).push([l, performance.now()]); }, label);
// The body N ms after the press, timed in the page, so the probe's own round trip adds nothing.
const bodyAt = (page, ms) => page.evaluate((d) => { const t = window.__cm[0][1]; setTimeout(() => { (window.__cm ??= []).push(["body", performance.now()]); window.__c7Body(true); }, Math.max(0, t + d - performance.now())); }, ms);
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
    const reduced = /-rm\b/.test(cell);
    const dark = /-dark\b/.test(cell);
    const kind = cell.replace(/-(rm|dark)\b/g, "");
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: dark ? "dark" : "light", reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://127.0.0.1:${port}/?am=c7-zero&body0=0&ox=40&oy=60`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        const opener = await page.evaluate(() => { const r = document.getElementById("opener").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
        const scheme = await page.evaluate(() => ({ rootDark: document.documentElement.classList.contains("dark"), bodyBg: getComputedStyle(document.body).backgroundColor, bodyInk: getComputedStyle(document.body).color }));
        await page.evaluate(SAMPLER);
        await sleep(100);
        await mark(page, "open"); await click(page);
        let rested = null;
        const late = /^late(\d+)$/.exec(kind);
        if (late) {
            await bodyAt(page, Number(late[1]));
            await sleep(Number(late[1]) + 100);
            rested = await rest(page);
            scheme.plateBg = await page.evaluate(() => { const el = document.querySelector('[data-slot="dialog-content"]'); return el ? getComputedStyle(el).backgroundColor : null; });
            await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(900);
        } else if (kind === "scrimhold") {
            await sleep(1200); await mark(page, "body"); await body(page, true);
            rested = await rest(page);
            scheme.plateBg = await page.evaluate(() => { const el = document.querySelector('[data-slot="dialog-content"]'); return el ? getComputedStyle(el).backgroundColor : null; });
            await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(900);
        } else if (kind === "closeheld") {
            await sleep(150); await mark(page, "escape"); await page.keyboard.press("Escape");
            await sleep(250); await mark(page, "body"); await body(page, true);
            await sleep(900);
        } else throw new Error(`unknown cell ${cell}`);
        const { samples, marks, leaves } = await page.evaluate(() => { window.__cOn = false; return { samples: window.__cs, marks: window.__cm, leaves: window.__c7Leaves }; });
        return { ...summarize({ cell, reduced, dark, opener, samples: samples.sort((a, b) => a.n - b.n), marks, leaves, rested, errors }), scheme };
    } finally {
        await context.close();
    }
}

function summarize({ cell, reduced, dark, opener, samples, marks, leaves, rested, errors }) {
    const t0 = marks[0][1];
    const at = Object.fromEntries(marks.map(([l, t]) => [l, Math.round(t - t0)]));
    const visible = (s) => !s.gone && s.h >= 1 && s.o > 0.002;
    const cx = (s) => s.x + s.w / 2, cy = (s) => s.y + s.h / 2;
    const ocx = opener.x + opener.w / 2, ocy = opener.y + opener.h / 2;
    const live = samples.filter((s) => s.t >= t0);
    const lastBox = [...live].reverse().find((s) => !s.gone && s.h >= 1 && s.o > 0.99);
    const travel = lastBox ? Math.hypot(cx(lastBox) - ocx, cy(lastBox) - ocy) : null;
    const firstVis = live.find(visible);
    const close = at.escape ?? Infinity;
    const opened = live.filter((s) => s.t - t0 < close);
    let maxStep = 0; const falls = [];
    let stall = null, run = null;
    for (let i = 1; i < opened.length; i++) {
        const a = opened[i - 1].so ?? 0, b = opened[i].so ?? 0;
        maxStep = Math.max(maxStep, Math.abs(b - a));
        if (b < a - 0.002) falls.push([Math.round(opened[i].t - t0), +(a - b).toFixed(4)]);
        const still = Math.abs(b - a) <= 0.002 && a > 0.03 && a < 0.97;
        if (still) {
            run ??= { from: Math.round(opened[i - 1].t - t0), value: +a.toFixed(3), frames: 1 };
            run.frames += 1;
        } else if (run) {
            run.lasts = Math.round(opened[i].t - t0) - run.from;
            if (!stall || run.lasts > stall.lasts) stall = run;
            run = null;
        }
    }
    const firstAt = (v) => { const s = opened.find((x) => (x.so ?? 0) >= v); return s ? Math.round(s.t - t0) : null; };
    // The plate while the scrim stalls: its opacity at the stall's first and last frames.
    let plateDuringStall = null;
    if (stall) {
        const inRun = opened.filter((s) => s.t - t0 >= stall.from && s.t - t0 < stall.from + stall.lasts);
        plateDuringStall = inRun.map((s) => (s.gone ? null : +s.o.toFixed(3)));
    }
    let closeRead = null;
    if (Number.isFinite(close)) {
        const after = live.filter((s) => s.t - t0 >= close);
        let rises = 0, prev = null, zeroAt = null;
        for (const s of after) {
            const v = s.so;
            if (prev != null && v != null && v > prev + 0.002) rises++;
            if (zeroAt == null && (v == null || v <= 0.002)) zeroAt = Math.round(s.t - t0);
            if (v != null) prev = v;
        }
        closeRead = { from: Math.round(close), scrimAtClose: after[0]?.so ?? null, rises, scrimGoneAt: zeroAt };
    }
    return {
        cell, reduced, dark, at, rested, leaves, errors, travel: travel && +travel.toFixed(1),
        scrimColour: live.find((s) => s.sbg)?.sbg ?? null,
        firstVisible: firstVis && { at: Math.round(firstVis.t - t0), o: +firstVis.o.toFixed(3), ofTravel: travel ? +(Math.hypot(cx(firstVis) - ocx, cy(firstVis) - ocy) / travel).toFixed(3) : null },
        scrimOpen: { maxStep: +maxStep.toFixed(4), fallCount: falls.length, falls: falls.slice(0, 6), at50: firstAt(0.5), at99: firstAt(0.99), longestStall: stall, plateDuringStall },
        close: closeRead,
        frames: opened.length,
        scrim: live.map((s) => [Math.round(s.t - t0), s.so == null ? null : +s.so.toFixed(4), s.gone ? null : +s.o.toFixed(3)]),
    };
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
                console.log(key, JSON.stringify({ at: r.at, firstVisible: r.firstVisible, scrimOpen: { ...r.scrimOpen, plateDuringStall: undefined }, close: r.close, colour: r.scrimColour, scheme: r.scheme, errors: r.errors.length }));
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
