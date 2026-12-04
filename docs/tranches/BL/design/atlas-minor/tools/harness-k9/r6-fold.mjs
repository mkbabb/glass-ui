// r6-fold.mjs (round 6 build seat): r5-fold.mjs with two cells, fold-rm-stop-1440 and
// fold-rm-stop-atlas-1440, the reduced fold with the harness switch stop=1 (widths stopped).
// r5-fold.mjs: round 5's copy of round 3's fold cells with each frame's cost (the round-4 critic's
// r3-probe-rc.mjs), judged on the 30 Hz clock (judge-fold.mjs's span30). Added cells:
//   fold-rm-css-1440   the stylesheet under reduced motion, the script told no (mm=0)
//   fold-js-rm-1440    the script told reduced motion (mm=1), the stylesheet not
//   fold-rm-atlas-1440 the reduced fold on atlas's layout
// r3-probe.mjs: round 3's cells (build seat), on one tree, in one engine.
//   node r3-probe.mjs <chromium|webkit> <port> <out.json> [cells]
// Cells (see R3Page.vue):
//   dialog-plain-1440            atlas's structure as it is: the close by Escape
//   dialog-held-<how>-1440       the entry held until leave-finished, closed by escape, scrim,
//                                button (the plate's close control) or back (a route pop)
//   sheet-plain-390, sheet-held-<how>-390   the same at 390: a bottom Sheet at detents [1]
//   fold-resize-1440             a fit table, host 1100 -> 1088 (7 columns to 6) -> 1100
//   fold-grain-1440              host 1088, every figure column 138 -> 150 px -> 138 px (same keys)
//   fold-drag-1440               host 1100 -> 1076 a pixel a frame, and back
//   fold-rm-1440                 fold-resize under prefers-reduced-motion
//   fold-atlas-1440              fold-resize then fold-grain on atlas's table layout, its
//                                virtualizer and a wrapping lead
// Every frame is read after its rendering update (a task posted from the rAF callback).
// One browser per run, a new context per cell, each context and the browser closed in finally.
import { chromium, webkit } from "playwright";
import { span30 } from "./judge-fold.mjs";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const HOWS = ["escape", "scrim", "button", "back"];
const ALL = [
    "dialog-plain-1440",
    ...HOWS.map((h) => `dialog-held-${h}-1440`),
    "sheet-plain-390",
    ...HOWS.map((h) => `sheet-held-${h}-390`),
    "fold-resize-1440",
    "fold-grain-1440",
    "fold-drag-1440",
    "fold-rm-1440",
    "fold-atlas-1440",
];
const cells = cellArg ? cellArg.split(",") : ALL;
const base = `http://127.0.0.1:${port}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ready(page, query) {
    await page.goto(`${base}?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
    const error = await page.evaluate(() => window.__amError ?? null);
    if (error) throw new Error(`page error: ${error}`);
}
const peek = (page) => page.evaluate(() => window.__r3Peek());
const cx = (r) => r.x + r.w / 2;
const cy = (r) => r.y + r.h / 2;

// ── the dialog ─────────────────────────────────────────────────────────────────────────
async function plateSteady(page, minMs, maxMs) {
    const t0 = Date.now();
    for (;;) {
        await sleep(200);
        const { tail } = await peek(page);
        const live = tail.filter((s) => !s.gone).slice(-10);
        if (live.length === 10 && Date.now() - t0 >= minMs) {
            const z = live.at(-1);
            const ok = live.every(
                (s) => Math.abs(cx(s) - cx(z)) <= 0.5 && Math.abs(cy(s) - cy(z)) <= 0.5 && Math.abs(s.w - z.w) <= 0.5 && Math.abs(s.h - z.h) <= 0.5 && Math.abs(s.o - z.o) <= 0.002,
            );
            if (ok) return Date.now() - t0;
        }
        if (Date.now() - t0 > maxMs) return -1;
    }
}

async function closeBy(page, how, phone) {
    if (how === "escape") return page.keyboard.press("Escape");
    if (how === "button") return page.click('[data-slot="dialog-close"]');
    if (how === "back") return page.evaluate(() => window.history.back());
    // The scrim: the first point down the inline-start edge that is outside the plate.
    const point = await page.evaluate((sel) => {
        const plate = document.querySelector(sel);
        for (let y = 4; y < window.innerHeight; y += 8)
            for (const x of [4, window.innerWidth - 4]) {
                const hit = document.elementFromPoint(x, y);
                if (hit && !plate.contains(hit)) return { x, y, hit: hit.className?.toString?.().slice(0, 60) ?? hit.tagName };
            }
        return null;
    }, phone ? '[data-slot="sheet-content"]' : '[data-slot="dialog-content"]');
    if (!point) return "no point outside the plate";
    await page.mouse.click(point.x, point.y);
    return point;
}

async function dialogCell(page, { hold, phone, how }) {
    await ready(page, `am=r3-dialog&hold=${hold ? 1 : 0}&phone=${phone ? 1 : 0}`);
    const bound = await page.evaluate(() => window.__r3Bound);
    const opener = await page.evaluate(() => {
        const r = document.getElementById("opener").getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height };
    });
    await page.evaluate(() => window.__r3Start("plate"));
    await sleep(100);
    await page.click("#opener");
    const openMs = await plateSteady(page, 1000, 10000);
    const mark = (await peek(page)).n;
    const closeAction = await closeBy(page, how, phone);
    const t0 = Date.now();
    for (;;) {
        await sleep(100);
        const gone = await page.evaluate((sel) => !document.querySelector(sel), phone ? '[data-slot="sheet-content"]' : '[data-slot="dialog-content"]');
        if (gone || Date.now() - t0 > 6000) break;
    }
    await sleep(300);
    const samples = await page.evaluate(() => window.__r3Stop());
    const after = await page.evaluate(() => ({ tick: window.__r3Tick, leaves: window.__r3Leaves, url: window.location.search }));
    const open = samples.slice(0, mark).filter((s) => !s.gone);
    const rest = open.at(-1);
    const closeAll = samples.slice(mark);
    const goneAt = closeAll.findIndex((s) => s.gone);
    const close = closeAll.slice(0, goneAt < 0 ? closeAll.length : goneAt).filter((s) => !s.gone);
    // A close frame is one that differs from the rest frame (the plate moved, shrank or faded).
    const moved = close.filter((s) => Math.abs(s.w - rest.w) > 0.5 || Math.abs(s.h - rest.h) > 0.5 || Math.abs(cy(s) - cy(rest)) > 0.5 || Math.abs(s.o - rest.o) > 0.002);
    const travel = Math.hypot(cx(rest) - cx(opener), cy(rest) - cy(opener));
    const share = (s) =>
        s && {
            centreOfTravel: +(Math.hypot(cx(s) - cx(opener), cy(s) - cy(opener)) / travel).toFixed(3),
            widthOfChange: +((s.w - opener.w) / (rest.w - opener.w)).toFixed(3),
            heightOfChange: +((s.h - opener.h) / (rest.h - opener.h)).toFixed(3),
            o: +s.o.toFixed(3),
            top: +s.y.toFixed(1),
            // The sheet: the share of its rest area still on screen, times its opacity.
            seen: +(((Math.max(0, Math.min(s.y + s.h, phone ? 844 : 900) - Math.max(0, s.y)) * s.w) / (rest.w * rest.h)) * s.o).toFixed(3),
        };
    let worst = null;
    // Round 9 (Q-9): a plate that fills the room (half the viewport or more each way) grew on
    // `bloom` and leaves on bloom's exit clock, on the same curve, so its bound is the panel's
    // scaled by the two clocks' lengths as the stylesheet resolves them.
    let exitBound = bound?.panelExit;
    let exitRow = "panel";
    if (!phone && exitBound) {
        const room = await page.evaluate(() => ({ w: window.innerWidth, h: window.innerHeight }));
        if (rest.w * 2 >= room.w && rest.h * 2 >= room.h) {
            const ms = await page.evaluate(() => {
                const probe = document.createElement("div");
                document.body.append(probe);
                const read = (name) => {
                    probe.style.transitionDuration = `var(${name})`;
                    return parseFloat(getComputedStyle(probe).transitionDuration) * 1000;
                };
                const out = { panel: read("--spring-panel-exit-duration"), bloom: read("--spring-bloom-exit-duration") };
                probe.remove();
                return out;
            });
            if (ms.panel > 0 && ms.bloom > 0) {
                exitBound = bound.panelExit * (ms.panel / ms.bloom);
                exitRow = `bloom (${Math.round(ms.bloom)} ms against the panel's ${Math.round(ms.panel)})`;
            }
        }
    }
    if (!phone && exitBound) {
        const allowC = exitBound * travel + 0.5;
        const allowW = exitBound * Math.abs(rest.w - opener.w) + 0.5;
        const allowO = exitBound + 0.002;
        for (let i = 1; i < close.length; i++) {
            const a = close[i - 1];
            const b = close[i];
            const spanned = Math.max(1, (b.fc ?? 0) - (a.fc ?? 0));
            const step = {
                ms: +(b.ft - a.ft).toFixed(1),
                frames: spanned,
                centre: +Math.hypot(cx(b) - cx(a), cy(b) - cy(a)).toFixed(2),
                width: +Math.abs(b.w - a.w).toFixed(2),
                opacity: +Math.abs(b.o - a.o).toFixed(4),
            };
            // The exit clock covers the time between the readings, held to one 30 Hz frame per
            // frame between them (`frameStep`, the clock it runs on).
            step.over = +(Math.max(step.centre / allowC, step.width / allowW, step.opacity / allowO) / span30(b.ft - a.ft, spanned)).toFixed(3);
            if (!worst || step.over > worst.over) worst = step;
        }
    }
    let monotone = true;
    for (let i = 1; i < close.length; i++) {
        const a = close[i - 1];
        const b = close[i];
        if (b.o > a.o + 1e-6 || b.w > a.w + 0.01 || b.h > a.h + 0.01) monotone = false;
        if (phone && b.y < a.y - 0.01) monotone = false;
    }
    const tick = after.tick.at(-1) ?? null;
    const last = share(moved.at(-1));
    let verdict;
    if (!hold) verdict = tick && tick.afterFlush === false && moved.length === 0 ? "UNMOUNTS-IN-TICK" : "PLAYS";
    else if (phone) verdict = tick?.afterFlush === true && moved.length >= 3 && monotone && after.leaves === 1 && !after.url.includes("browse") && !(await page.evaluate(() => !!document.querySelector('[data-slot="sheet-content"]'))) ? "GREEN" : "RED";
    else
        verdict =
            tick?.afterFlush === true && moved.length >= 3 && monotone && after.leaves === 1 && !after.url.includes("browse") && last && last.centreOfTravel <= 0.1 && Math.abs(last.widthOfChange) <= 0.1 && Math.abs(last.heightOfChange) <= 0.1 && (worst?.over ?? 0) <= 1
                ? "GREEN"
                : "RED";
    return {
        how,
        closeAction,
        bound,
        exitRow,
        opener,
        rest,
        travel: +travel.toFixed(1),
        openMs,
        tick,
        leaves: after.leaves,
        url: after.url,
        closeFrames: close.length,
        movedFrames: moved.length,
        firstMoved: share(moved[0]),
        lastMoved: last,
        monotone,
        worstClose: worst,
        closeSeries: close.map((s) => [s.ft, +cx(s).toFixed(1), +cy(s).toFixed(1), +s.w.toFixed(1), +s.h.toFixed(1), +s.o.toFixed(3)]),
        verdict,
    };
}

// ── the fold ───────────────────────────────────────────────────────────────────────────
const same = (a, b) => a.n === b.n && a.moving === b.moving && a.ws.length === b.ws.length && a.ws.every((w, i) => Math.abs(w - b.ws[i]) <= 0.01);
async function foldSteady(page, minMs, maxMs) {
    const t0 = Date.now();
    for (;;) {
        await sleep(150);
        const { tail } = await peek(page);
        if (tail.length >= 12 && Date.now() - t0 >= minMs && tail.every((s) => same(s, tail.at(-1)) && s.moving === 0)) return Date.now() - t0;
        if (Date.now() - t0 > maxMs) return -1;
    }
}

/** Judges the frames of one phase. `swap` marks a phase whose first frame re-declares the widths.
 *  The moving column is the last; its cells take `width·k` and the table spreads its spare width
 *  over every column in proportion, so one step of k moves the column's painted width by at most
 *  k's step times the painted width of a figure column beside it (each figure column declares the
 *  same width). The allowance is one 60 Hz frame of the clock times the wider of those widths in
 *  the two frames, plus half a pixel. A step whose viewport changed width (a resize) is not judged. */
function judgeFold(frames, { bound, swap }) {
    const steps = [];
    let vanished = [];
    let appeared = [];
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1];
        const b = frames[i];
        if (b.n < a.n) vanished.push({ ft: b.ft, from: a.n, to: b.n, leftWidth: a.ws.slice(b.n).reduce((x, y) => x + y, 0), leftOpacity: a.os.at(-1) });
        if (b.n > a.n) appeared.push({ ft: b.ft, from: a.n, to: b.n, newWidth: b.ws.slice(a.n).reduce((x, y) => x + y, 0), newOpacity: b.os.at(-1) });
        const n = Math.min(a.n, b.n);
        let max = 0;
        let at = -1;
        for (let c = 0; c < n; c++) {
            const d = Math.abs(b.ws[c] - a.ws[c]);
            if (d > max) {
                max = d;
                at = c;
            }
        }
        const beside = Math.max(...a.ws.slice(1, n - 1), ...b.ws.slice(1, n - 1));
        // The frames between the two readings: a reading taken after the next frame ran
        // carries that frame's count.
        const spanned = Math.max(1, (b.fc ?? 0) - (a.fc ?? 0));
        const allow = bound * beside * span30(b.ft - a.ft, spanned) + 0.5;
        steps.push({ ft: b.ft, ms: +(b.ft - a.ft).toFixed(1), frames: spanned, max: +max.toFixed(2), column: at, allow: +allow.toFixed(2), over: +(max / allow).toFixed(3), host: b.host !== a.host || b.cw !== a.cw });
    }
    const judged = swap ? steps.slice(1) : steps;
    const worst = judged.filter((s) => !s.host).reduce((m, s) => (s.over > (m?.over ?? -1) ? s : m), null);
    const movingFrames = frames.filter((f) => f.moving > 0).length;
    const overflow = frames.filter((f) => f.sw != null && f.sw > f.cw + 1).length;
    return {
        frames: frames.length,
        movingFrames,
        overflow,
        vanished,
        appeared,
        swapStep: swap ? steps[0] : undefined,
        worst,
        over: worst ? worst.over : 0,
        held: overflow === 0 && vanished.every((v) => v.leftWidth <= 1.5) && appeared.every((v) => v.newWidth <= 1.5) && (!worst || worst.over <= 1) && movingFrames >= 3,
    };
}

async function foldPhase(page, act, opts) {
    await page.evaluate(() => window.__r3Start("fold"));
    await sleep(120);
    const before = (await peek(page)).tail.at(-1);
    await page.evaluate(act);
    const settleMs = await foldSteady(page, 500, 8000);
    const frames = await page.evaluate(() => window.__r3Stop());
    const boxes = await page.evaluate(() => window.__r3Boxes());
    const start = frames.findIndex((f) => !same(f, before));
    const phase = start < 0 ? [] : frames.slice(Math.max(0, start - 1));
    return { settleMs, before, judged: judgeFold(phase, opts), boxes, series: phase.map((f) => ({ ft: f.ft, fc: f.fc, rc: f.rc, n: f.n, ws: f.ws, os: f.os, mv: f.moving, sw: f.sw, cw: f.cw, ov: f.ov, gp: f.gp, hs: f.hs })) };
}

async function foldCell(page, { layout, kind, mm, stop }) {
    const start = kind === "grain" ? "w=1088&fig=138" : "w=1100&fig=139";
    await ready(page, `am=r3-fold&layout=${layout}&${start}${mm != null ? `&mm=${mm}` : ""}${stop ? "&stop=1" : ""}`);
    await sleep(600);
    const bound = await page.evaluate(() => window.__r3Bound);
    const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
    const b = reduced ? bound.reduced : bound.dock;
    const boxes0 = await page.evaluate(() => window.__r3Boxes());
    const phases = {};
    if (kind === "resize" || kind === "atlas") {
        phases.fold = await foldPhase(page, () => window.__r3Width(1088), { bound: b });
        phases.back = await foldPhase(page, () => window.__r3Width(1100), { bound: b });
    }
    if (kind === "atlas") {
        await page.evaluate(() => window.__r3Width(1088));
        await sleep(1500);
        await page.evaluate(() => window.__r3Fig(138));
        await sleep(1500);
        phases.grainFold = await foldPhase(page, () => window.__r3Fig(150), { bound: b, swap: true });
        phases.grainBack = await foldPhase(page, () => window.__r3Fig(138), { bound: b, swap: true });
    }
    if (kind === "grain") {
        phases.grainFold = await foldPhase(page, () => window.__r3Fig(150), { bound: b, swap: true });
        phases.grainBack = await foldPhase(page, () => window.__r3Fig(138), { bound: b, swap: true });
    }
    if (kind === "drag") {
        const drag = (from, to) =>
            new Promise((resolve) => {
                let w = from;
                const tick = () => {
                    w += Math.sign(to - from);
                    window.__r3Width(w);
                    if (w !== to) requestAnimationFrame(tick);
                    else resolve();
                };
                requestAnimationFrame(tick);
            });
        phases.dragIn = await foldPhase(page, `(${drag})(1100, 1076)`, { bound: b });
        phases.dragOut = await foldPhase(page, `(${drag})(1076, 1100)`, { bound: b });
    }
    const held = Object.values(phases).every((p) => p.judged.held);
    return { reduced, bound, boxes0, phases, verdict: held ? "GREEN" : "RED" };
}

const browserType = engine === "webkit" ? webkit : chromium;
const results = { engine, port, at: new Date().toISOString(), cells: {} };
const browser = await browserType.launch({ headless: true });
results.version = browser.version();
try {
    for (const cell of cells) {
        const phone = cell.endsWith("-390");
        const context = await browser.newContext({
            viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            deviceScaleFactor: 1,
            reducedMotion: cell.startsWith("fold-rm") ? "reduce" : "no-preference",
        });
        const errors = [];
        try {
            const page = await context.newPage();
            page.on("pageerror", (e) => errors.push(String(e)));
            page.on("console", (m) => {
                if (m.type() === "error") errors.push(`error: ${m.text()}`.slice(0, 300));
            });
            let data;
            const m = /^(dialog|sheet)-(plain|held)(?:-(\w+))?-/.exec(cell);
            if (m) data = await dialogCell(page, { hold: m[2] === "held", phone: m[1] === "sheet", how: m[3] ?? "escape" });
            else if (cell === "fold-resize-1440") data = await foldCell(page, { layout: "glass", kind: "resize" });
            else if (cell === "fold-grain-1440") data = await foldCell(page, { layout: "glass", kind: "grain" });
            else if (cell === "fold-drag-1440") data = await foldCell(page, { layout: "glass", kind: "drag" });
            else if (cell === "fold-rm-1440") data = await foldCell(page, { layout: "glass", kind: "resize" });
            // The stylesheet reduced and the script not (the spring's fold under reduced rules).
            else if (cell === "fold-rm-css-1440") data = await foldCell(page, { layout: "glass", kind: "resize", mm: 0 });
            // The script reduced and the stylesheet not (the reduced clock under the full rules).
            else if (cell === "fold-js-rm-1440") data = await foldCell(page, { layout: "glass", kind: "resize", mm: 1 });
            else if (cell === "fold-rm-atlas-1440") data = await foldCell(page, { layout: "atlas", kind: "resize" });
            else if (cell === "fold-rm-stop-1440") data = await foldCell(page, { layout: "glass", kind: "resize", stop: true });
            else if (cell === "fold-rm-stop-atlas-1440") data = await foldCell(page, { layout: "atlas", kind: "resize", stop: true });
            else if (cell === "fold-atlas-1440") data = await foldCell(page, { layout: "atlas", kind: "atlas" });
            results.cells[cell] = { ...data, errors };
            console.log(cell, data.verdict);
        } catch (e) {
            results.cells[cell] = { error: String(e?.stack ?? e), errors };
            console.log(cell, "ERROR", String(e));
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
