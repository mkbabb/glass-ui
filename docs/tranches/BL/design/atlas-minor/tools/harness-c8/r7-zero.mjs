// r7-zero.mjs (round 7 build seat): a Dialog grown from its opener whose plate has no box until
// its body renders `late` ms after the open (R6-3).
//   node r7-zero.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [cells]
// Cells: zero-0-1440, zero-300-1440, zero-1200-1440 (late 0, 300 and 1,200 ms), and
// zero-rm-300-1440 (300 ms under prefers-reduced-motion). Each opens ?am=r7-zero from its
// 160 x 40 button at (40, 60), reads the plate's rect and opacity on every frame after the
// frame's rendering update (a task posted from its callback), closes it with Escape once it
// rests, and reads on until it unmounts.
// The judge is the 30 Hz clock's (builder-read.mjs): one 60 Hz frame of the clock in play is
// window.__amBound's, read from ?am=dialog on the same tree; a pair of visible frames may move
// what the clock covers in the longest of its interval and its neighbours', held to one 30 Hz
// frame (span30). A frame with no box or at opacity 0 paints nothing. The plate's first visible
// frame is judged against the opener's box at opacity 0, so a plate that appears whole, or
// anywhere but on its opener, fails. GREEN also needs the plate at rest before the close, and a
// close that only nears the opener, shrinks and fades; its unmount is judged as its last step,
// from the last painted frame to the opener's box at opacity 0. Under reduced motion the plate must not move or resize, and only its
// opacity is judged, against the held fade's clock.
// One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { span30 } from "./judge-fold.mjs";

const [engine, portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const cells = cellArg ? cellArg.split(",") : ["zero-0-1440", "zero-300-1440", "zero-1200-1440", "zero-rm-300-1440"];
const launcher = engine === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const result = { engine, cells: {} };

const SAMPLER = `(() => {
  window.__zs = []; window.__zOn = true; let fc = 0;
  const read = (ft, n) => {
    const el = document.querySelector('[data-slot="dialog-content"]');
    if (!el) { window.__zs.push({ ft, n, t: performance.now(), gone: true }); return; }
    const r = el.getBoundingClientRect();
    window.__zs.push({ ft, n, t: performance.now(), x: r.x, y: r.y, w: r.width, h: r.height, o: Number(getComputedStyle(el).opacity) });
  };
  const loop = (ft) => { const n = ++fc; setTimeout(() => read(ft, n), 0); if (window.__zOn) requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})()`;

async function zero(browser, port, cell) {
    const reduced = cell.includes("-rm-");
    const late = Number(cell.split("-").at(-2));
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://127.0.0.1:${port}/?am=dialog&ox=40&oy=60`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        const bound = await page.evaluate(() => window.__amBound ?? null);
        await page.goto(`http://127.0.0.1:${port}/?am=r7-zero&late=${late}&ox=40&oy=60`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        const opener = await page.evaluate(() => { const r = document.getElementById("opener").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
        await page.evaluate(SAMPLER);
        await sleep(100);
        await page.click("#opener");
        // The close waits for the plate to rest: its last ten frames within half a pixel and
        // 0.002 of opacity, at least `late` + 1 s after the open and at most `late` + 10 s.
        const t0 = Date.now();
        for (;;) {
            await sleep(250);
            const steady = await page.evaluate(() => {
                const l = window.__zs.filter((s) => !s.gone && s.h >= 1).slice(-10);
                if (l.length < 10) return false;
                const z = l.at(-1);
                return l.every((s) => Math.abs(s.x - z.x) <= 0.5 && Math.abs(s.y - z.y) <= 0.5 && Math.abs(s.w - z.w) <= 0.5 && Math.abs(s.h - z.h) <= 0.5 && Math.abs(s.o - z.o) <= 0.002 && z.o > 0.99);
            });
            if ((steady && Date.now() - t0 >= late + 1000) || Date.now() - t0 >= late + 10000) break;
        }
        const closeAt = await page.evaluate(() => window.__zs.length);
        await page.keyboard.press("Escape");
        await page.waitForFunction(() => !document.querySelector('[data-slot="dialog-content"]'), null, { timeout: 5000 });
        await sleep(150);
        const { samples, openAt, bodyAt } = await page.evaluate(() => { window.__zOn = false; return { samples: window.__zs, openAt: window.__r7OpenAt, bodyAt: window.__r7BodyAt }; });
        return judge({ cell, reduced, late, bound, opener, samples: samples.sort((a, b) => a.n - b.n), closeAt, openAt, bodyAt, errors });
    } finally {
        await context.close();
    }
}

function judge({ cell, reduced, late, bound, opener, samples, closeAt, openAt, bodyAt, errors }) {
    const cx = (s) => s.x + s.w / 2, cy = (s) => s.y + s.h / 2;
    const visible = (s) => !s.gone && s.h >= 1 && s.o > 0.002;
    const firstOpen = samples.findIndex((s) => s.t >= openAt);
    const open = samples.slice(firstOpen, closeAt).filter((s) => !s.gone);
    const closeAll = samples.slice(closeAt);
    const goneAt = closeAll.findIndex((s) => s.gone);
    const close = closeAll.slice(0, goneAt < 0 ? undefined : goneAt).filter((s) => !s.gone);
    const rest = open.at(-1);
    const travel = Math.hypot(cx(rest) - (opener.x + opener.w / 2), cy(rest) - (opener.y + opener.h / 2));
    const widthSpan = reduced ? 0 : Math.abs(rest.w - opener.w);
    const heightSpan = reduced ? 0 : Math.abs(rest.h - opener.h);
    const clockOpen = reduced ? Math.max(bound.panelReduced ?? 0, bound.presentReduced ?? 0) : bound.panel;
    const clockClose = reduced ? Math.max(bound.panelReduced ?? 0, bound.presentReduced ?? 0) : bound.panelExit;
    // The opener's box at opacity 0 stands for the frame before the first visible one.
    const ghost = (s) => ({ ...s, x: reduced ? rest.x : opener.x, y: reduced ? rest.y : opener.y, w: reduced ? rest.w : opener.w, h: reduced ? rest.h : opener.h, o: 0 });
    const steps = (list, b, lead) => {
        const seq = lead ? [lead, ...list] : list;
        const out = [];
        for (let i = 1; i < seq.length; i++) {
            const a = seq[i - 1], s = seq[i];
            if (!visible(a) && !visible(s)) continue;
            const ms = s.ft - a.ft;
            const prev = i > 1 ? seq[i - 1].ft - seq[i - 2].ft : 0;
            const next = i + 1 < seq.length ? seq[i + 1].ft - s.ft : 0;
            const longest = Math.max(ms, prev, next);
            const centre = Math.hypot(cx(s) - cx(a), cy(s) - cy(a));
            const w = Math.abs(s.w - a.w), h = Math.abs(s.h - a.h), o = Math.abs(s.o - a.o);
            const allowC = reduced ? 1 : b * travel + 0.5;
            const allowW = reduced ? 1 : b * widthSpan + 0.5;
            const allowH = reduced ? 1 : b * heightSpan + 0.5;
            const allowO = b + 0.002;
            const over = Math.max(centre / allowC, w / allowW, h / allowH, o / allowO) / span30(longest, 1);
            out.push({ i, at: Math.round(s.t - openAt), ms: +ms.toFixed(1), centre: +centre.toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1), o: +o.toFixed(3), over: +over.toFixed(3) });
        }
        return out;
    };
    const firstVis = open.findIndex(visible);
    const before = firstVis < 0 ? open : open.slice(0, firstVis);
    const invisibleBefore = before.every((s) => !visible(s));
    const openSteps = firstVis < 0 ? [] : steps(open.slice(firstVis), clockOpen, ghost(open[firstVis - 1] ?? open[firstVis]));
    // The unmount is the close's last step: from the last painted frame to nothing, judged as
    // a step to the opener's box at opacity 0 (under reduced motion, to the plate's own).
    const gone = closeAll[goneAt];
    const end = gone && close.length ? { ...ghost(close.at(-1)), ft: gone.ft, t: gone.t } : null;
    const closeSteps = steps(end ? [...close, end] : close, clockClose);
    const worst = (l) => l.reduce((m, s) => (s.over > (m?.over ?? -1) ? s : m), null);
    const lastTen = open.slice(-10);
    const restSteady = lastTen.length === 10 && lastTen.every((s) => Math.abs(cx(s) - cx(rest)) <= 0.5 && Math.abs(cy(s) - cy(rest)) <= 0.5 && Math.abs(s.w - rest.w) <= 0.5 && Math.abs(s.h - rest.h) <= 0.5 && Math.abs(s.o - rest.o) <= 0.002);
    const toOpener = (s) => Math.hypot(cx(s) - (opener.x + opener.w / 2), cy(s) - (opener.y + opener.h / 2));
    let closeMonotone = true;
    for (let i = 1; i < close.length; i++) {
        const a = close[i - 1], b = close[i];
        if ((!reduced && toOpener(b) > toOpener(a) + 0.01) || b.w > a.w + 0.01 || b.h > a.h + 0.01 || b.o > a.o + 1e-6) closeMonotone = false;
    }
    const last = close.at(-1);
    const still = !reduced || [...open, ...close].filter((s) => s.h >= 1).every((s) => Math.abs(cx(s) - cx(rest)) <= 1 && Math.abs(cy(s) - cy(rest)) <= 1 && Math.abs(s.w - rest.w) <= 1 && Math.abs(s.h - rest.h) <= 1);
    const wo = worst(openSteps), wc = worst(closeSteps);
    const stepsHold = firstVis >= 0 && (wo?.over ?? 0) <= 1 && (wc?.over ?? 0) <= 1;
    const fv = firstVis >= 0 ? open[firstVis] : null;
    const verdict = invisibleBefore && stepsHold && restSteady && closeMonotone && still && errors.length === 0 ? "GREEN" : "RED";
    return {
        verdict, late, reduced, bound, opener, rest: rest && { x: rest.x, y: rest.y, w: rest.w, h: rest.h, o: rest.o }, travel: +travel.toFixed(1),
        bodyAfterOpen: bodyAt != null ? Math.round(bodyAt - openAt) : null,
        framesBeforeVisible: before.length, invisibleBefore,
        firstVisible: fv && { at: Math.round(fv.t - openAt), o: +fv.o.toFixed(3), centreFromOpener: +toOpener(fv).toFixed(1), ofTravel: +(toOpener(fv) / travel).toFixed(3), w: +fv.w.toFixed(1), h: +fv.h.toFixed(1) },
        worstOpen: wo, worstClose: wc, stepsHold, restSteady, closeMonotone, still,
        lastClose: last && { ofTravel: +(toOpener(last) / travel).toFixed(3), o: +last.o.toFixed(3) },
        openFrames: open.length, closeFrames: close.length, errors,
        series: open.map((s) => [Math.round(s.t - openAt), +cx(s).toFixed(1), +cy(s).toFixed(1), +s.w.toFixed(1), +s.h.toFixed(1), +s.o.toFixed(3)]),
    };
}

const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const [tree, port] of Object.entries(trees)) {
        for (const cell of cells) {
            const key = `${cell}@${tree}`;
            try {
                const r = await zero(browser, port, cell);
                result.cells[key] = r;
                console.log(key, r.verdict, JSON.stringify({ firstVisible: r.firstVisible, worstOpen: r.worstOpen, worstClose: r.worstClose, bodyAfterOpen: r.bodyAfterOpen }));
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
