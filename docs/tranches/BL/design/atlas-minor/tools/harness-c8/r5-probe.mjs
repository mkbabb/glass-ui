// r5-probe.mjs: round 5's copy of round 4's cells (build seat), judged on the 30 Hz clock
// (judge-fold.mjs's span30); grow-<plate>-busy<ms>-1440 runs the grow on a page whose every
// frame holds the main thread <ms> (busy=25 paints at about 30 Hz).
// r4-probe.mjs: round 4's cells (build seat), on one tree, in one engine and one lane.
//   node r4-probe.mjs <chromium|webkit> <tree=port[,tree=port...]> <out.json> [cells[@tree+tree]...] [cpu|gpu]
// Each cell runs on every tree named after its @ (all trees when none), in one browser; its
// record is cells["<cell>@<tree>"].
// Cells:
//   sheet-390, sheet-heavy-390   atlas's phone route (R4Page.vue): the rise and the close of a
//                                bottom Sheet at detents [1], every step between painted frames
//                                judged against one 60 Hz frame of the travel leg's spring
//                                (bloom) times the travel; the projection on every visible
//                                frame; the window's error events. heavy: atlas's first open.
//   grain-task-<i>-1440          R3Page's fit table at 1,088 px, every figure column 138 -> 150 px
//                                (6 columns) -> 138 px (7), the switch made in a task between
//                                frames, as the round-3 critic made it. The switch's frame is the
//                                first frame that starts after the switch.
//   grain-raf-<i>-1440           the same, the switch made in a frame's callback: that frame
//                                paints it.
//   grain-atlas-<i>-1440         grain-task on atlas's table layout and virtualizer.
//   grain-late-<i>-1440          grain-task with every ResizeObserver report handed to its
//                                callback in the next frame's callback: the ruler's report
//                                lands a frame after the switch has painted, in either engine.
//   foldcost-glass[-<i>]-1440, foldcost-atlas[-<i>]-1440   the 7-to-6 fold from a resize and
//                                back, with each frame's main-thread time (rc) while a column
//                                moves and at rest, and when the resize was made.
//   grow-small[-<i>]-1440, grow-atlas[-<i>]-1440   a Dialog grown from its door: the builder's 512 px plate
//                                (Page.vue) and atlas's 1,248 x 828 plate held to its exit
//                                (SciPage.vue): frame gaps and frame times while the plate moves.
//   raster-small-1440, raster-atlas-1440   (Chromium) the same grows under a trace: the raster
//                                tasks and drawn frames in each 100 ms after the click, so a
//                                plate rastered again at each frame's scale shows as raster
//                                tasks on every frame while it moves and none at rest.
// lane (Chromium only): cpu is Playwright's headless shell as it is (software raster); gpu is
// the same shell with --use-angle=metal --enable-gpu --ignore-gpu-blocklist (the GPU lane, which
// a frame-rate witness needs). Each cell reads the WebGL renderer into its record.
// Every frame is read after its rendering update (a task posted from the rAF callback). One
// browser per run, a new context per cell, each context and the browser closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { clean, judgeFold, span30 } from "./judge-fold.mjs";

const [engine, portArg, out, cellArg, laneArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const lane = engine === "chromium" ? (laneArg ?? "cpu") : "webkit";
const ALL = [
    "sheet-390",
    "sheet-heavy-390",
    ...[1, 2, 3].map((i) => `grain-task-${i}-1440`),
    ...[1, 2].map((i) => `grain-raf-${i}-1440`),
    "grain-atlas-1-1440",
    "foldcost-glass-1440",
    "foldcost-atlas-1440",
    "grow-small-1440",
    "grow-atlas-1440",
];
const runs = (cellArg && cellArg !== "all" ? cellArg.split(",") : ALL).flatMap((spec) => {
    const [cell, on] = spec.split("@");
    return (on ? on.split("+") : Object.keys(trees)).map((tree) => ({ cell, tree }));
});
let base = "";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const nums = (xs) => xs.filter((x) => typeof x === "number" && Number.isFinite(x));
const median = (raw) => {
    const xs = nums(raw);
    if (!xs.length) return null;
    const s = [...xs].sort((a, b) => a - b);
    return +s[Math.floor(s.length / 2)].toFixed(2);
};
const pct = (raw, p) => {
    const xs = nums(raw);
    if (!xs.length) return null;
    const s = [...xs].sort((a, b) => a - b);
    return +s[Math.min(s.length - 1, Math.floor(s.length * p))].toFixed(2);
};
const max = (raw) => {
    const xs = nums(raw);
    return xs.length ? +Math.max(...xs).toFixed(2) : null;
};

async function ready(page, query) {
    await page.goto(`${base}?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
    const error = await page.evaluate(() => window.__amError ?? null);
    if (error) throw new Error(`page error: ${error}`);
}
async function renderer(page) {
    return page.evaluate(() => {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl");
        if (!gl) return null;
        const info = gl.getExtension("WEBGL_debug_renderer_info");
        const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return String(name);
    });
}

// ── the phone route ────────────────────────────────────────────────────────────────────
async function sheetSteady(page, minMs, maxMs) {
    const t0 = Date.now();
    for (;;) {
        await sleep(200);
        const { tail } = await page.evaluate(() => window.__r4Peek());
        const live = tail.filter((s) => !s.gone).slice(-10);
        if (live.length === 10 && Date.now() - t0 >= minMs && live.every((s) => Math.abs(s.top - live.at(-1).top) <= 0.5 && Math.abs(s.h - live.at(-1).h) <= 0.5))
            return Date.now() - t0;
        if (Date.now() - t0 > maxMs) return -1;
    }
}
const readRest = (page) =>
    page.evaluate(() => {
        const vp = document.querySelector(".data-table-viewport");
        const cards = [...document.querySelectorAll(".data-table-card")].map((c) => c.getBoundingClientRect()).sort((a, b) => a.top - b.top);
        let overlaps = 0;
        for (let i = 1; i < cards.length; i++) if (cards[i].top < cards[i - 1].bottom - 0.5) overlaps++;
        const r = (el) => {
            if (!el) return null;
            const b = el.getBoundingClientRect();
            return { top: +b.top.toFixed(1), h: +b.height.toFixed(1), w: +b.width.toFixed(1) };
        };
        const section = document.querySelector(".source-browser");
        return {
            viewportIsCards: !!vp?.classList.contains("data-table-cards"),
            viewport: r(vp),
            vpScroll: vp ? { top: vp.scrollTop, sh: vp.scrollHeight, ch: vp.clientHeight, sw: vp.scrollWidth, cw: vp.clientWidth } : null,
            sectionScroll: section ? section.scrollTop : null,
            pageScroll: document.scrollingElement?.scrollTop ?? null,
            sheet: r(document.querySelector('[data-slot="sheet-content"]')),
            mounted: cards.length,
            overlaps,
            virtual: window.__r4Virtual(),
        };
    });

/** Every step between two present frames, judged against `allow` px per frame spanned. */
function judgeTops(frames, allow) {
    let worst = null;
    const steps = [];
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1];
        const b = frames[i];
        const spanned = Math.max(1, (b.fc ?? 0) - (a.fc ?? 0));
        const step = { ft: b.ft, ms: +(b.ft - a.ft).toFixed(1), frames: spanned, px: +Math.abs(b.top - a.top).toFixed(2), from: a.top, to: b.top };
        step.over = +(step.px / (allow * span30(b.ft - a.ft, spanned))).toFixed(3);
        steps.push(step);
        if (!worst || step.over > worst.over) worst = step;
    }
    const largest = steps.reduce((m, s) => (s.px > (m?.px ?? -1) ? s : m), null);
    return { worst, largest, steps: steps.length };
}

async function sheetCell(page, heavy) {
    await ready(page, `am=r4-sheet&heavy=${heavy ? 1 : 0}`);
    const bound = await page.evaluate(() => window.__r4Bound);
    await page.evaluate(() => window.__r4Start());
    await sleep(150);
    await page.click("#opener");
    const openMs = await sheetSteady(page, 1200, 10000);
    const atRest = await readRest(page);
    const vp = atRest.viewport;
    if (vp) {
        await page.mouse.move(195, vp.top + Math.min(vp.h, 400) / 2);
        for (let i = 0; i < 8; i++) {
            await page.mouse.wheel(0, 500);
            await sleep(60);
        }
        await sleep(900);
    }
    const afterWheel = await readRest(page);
    const mark = (await page.evaluate(() => window.__r4Peek())).n;
    await page.keyboard.press("Escape");
    const t0 = Date.now();
    for (;;) {
        await sleep(100);
        const gone = await page.evaluate(() => !document.querySelector('[data-slot="sheet-content"]'));
        if (gone || Date.now() - t0 > 8000) break;
    }
    await sleep(300);
    const samples = await page.evaluate(() => window.__r4Stop());
    const after = await page.evaluate(() => ({ errors: window.__r4Errors, tasks: window.__r4Tasks, leaves: window.__r4Leaves }));
    // The Sheet starts past the screen's foot (its top at the viewport's height). The first
    // reading that finds it is judged from there, over the frames since the last reading that
    // did not find it: a reading posted from a frame can run after later frames have rendered.
    const firstPresent = samples.findIndex((s) => !s.gone);
    const lastGone = firstPresent > 0 ? samples[firstPresent - 1] : null;
    const start = lastGone ? { ft: lastGone.ft, fc: lastGone.fc, top: 844, start: true } : null;
    const rise = samples.slice(0, mark).filter((s) => !s.gone);
    const closeAll = samples.slice(mark);
    const goneAt = closeAll.findIndex((s) => s.gone);
    const close = closeAll.slice(0, goneAt < 0 ? closeAll.length : goneAt).filter((s) => !s.gone);
    const restTop = rise.at(-1)?.top ?? 0;
    const travel = 844 - restTop;
    const allow = bound.bloom * travel + 0.5;
    const visible = rise.filter((s) => s.top < 844);
    const tableFrames = visible.filter((s) => s.heads > 0 && !s.cards);
    const loops = after.errors.filter((e) => /ResizeObserver loop/.test(e.message));
    const riseJudge = judgeTops(start ? [start, ...rise] : rise, allow);
    const lateReads = samples.slice(0, mark).filter((s, i, a) => i > 0 && s.fc === a[i - 1].fc).length;
    const closeJudge = judgeTops(close, allow);
    const gaps = (fs) => fs.slice(1).map((s, i) => s.ft - fs[i].ft);
    const moving = (fs) => fs.filter((s, i) => i > 0 && Math.abs(s.top - fs[i - 1].top) > 0.5);
    const verdict =
        riseJudge.worst?.over <= 1 && closeJudge.worst?.over <= 1 && tableFrames.length === 0 && loops.length === 0 && atRest.viewportIsCards && afterWheel.vpScroll?.top >= 3999 && afterWheel.overlaps === 0 && after.leaves === 1
            ? "GREEN"
            : "RED";
    return {
        heavy,
        bound,
        travel,
        allowPerFrame: +allow.toFixed(2),
        openMs,
        atRest,
        afterWheel,
        firstVisible: visible[0] ?? null,
        tableFramesVisible: tableFrames.length,
        projections: [...new Set(visible.map((s) => (s.cards ? "cards" : s.heads > 0 ? `table:${s.heads}` : "none")))],
        start,
        lateReads,
        rise: { ...riseJudge, frames: rise.length, movingFrames: moving(rise).length, medianGap: median(gaps(rise)), rcMedian: median(rise.map((s) => s.rc)), rcMax: max(rise.map((s) => s.rc)) },
        close: { ...closeJudge, frames: close.length, movingFrames: moving(close).length, lastTop: close.at(-1)?.top ?? null },
        riseSeries: rise.slice(0, 40).map((s) => [s.ft, s.fc, s.top, s.cards ? "c" : s.heads, s.mounted, s.rc]),
        closeSeries: close.map((s) => [s.ft, s.fc, s.top, s.o]),
        errors: after.errors,
        loops: loops.length,
        tasks: after.tasks,
        leaves: after.leaves,
        verdict,
    };
}

// ── the fold ───────────────────────────────────────────────────────────────────────────
const same = (a, b) => a.n === b.n && a.moving === b.moving && a.ws.length === b.ws.length && a.ws.every((w, i) => Math.abs(w - b.ws[i]) <= 0.01);
const peek = (page) => page.evaluate(() => window.__r3Peek());
async function foldSteady(page, minMs, maxMs) {
    const t0 = Date.now();
    for (;;) {
        await sleep(150);
        const { tail } = await peek(page);
        if (tail.length >= 12 && Date.now() - t0 >= minMs && tail.every((s) => same(s, tail.at(-1)) && s.moving === 0)) return Date.now() - t0;
        if (Date.now() - t0 > maxMs) return -1;
    }
}

function frameCost(raw) {
    const moving = clean(raw).filter((f) => f.moving > 0);
    const gaps = moving.slice(1).map((f, i) => f.ft - moving[i].ft);
    return { frames: moving.length, rcMedian: median(moving.map((f) => f.rc)), rcP90: pct(moving.map((f) => f.rc), 0.9), rcMax: max(moving.map((f) => f.rc)), gapMedian: median(gaps), gapMax: max(gaps) };
}

async function foldPhase(page, act, { bound, via }) {
    await page.evaluate(() => window.__r3Start("fold"));
    await sleep(400);
    const restFrames = (await peek(page)).tail;
    const before = restFrames.at(-1);
    let actAt = null;
    if (via === "raf")
        actAt = await page.evaluate(
            (src) =>
                new Promise((resolve) =>
                    requestAnimationFrame((ft) => {
                        (0, eval)(src)();
                        resolve(ft - 0.01);
                    }),
                ),
            act,
        );
    else
        actAt = await page.evaluate((src) => {
            const at = performance.now();
            (0, eval)(src)();
            return at;
        }, act);
    const settleMs = await foldSteady(page, 500, 8000);
    const frames = await page.evaluate(() => window.__r3Stop());
    // Let the sampler's last frame run, so it stops before the next phase starts its own.
    await sleep(150);
    const startAt = frames.findIndex((f) => f.ft > actAt);
    const phase = startAt < 1 ? frames : frames.slice(startAt - 1);
    const rest = frames.slice(0, Math.max(0, startAt - 1));
    const restGaps = rest.slice(1).map((f, i) => f.ft - rest[i].ft);
    return {
        settleMs,
        via,
        actAt,
        judged: judgeFold(phase, { bound, actAt, switched: via !== "resize" }),
        cost: { moving: frameCost(phase), rest: { frames: rest.length, rcMedian: median(rest.map((f) => f.rc)), rcMax: max(rest.map((f) => f.rc)), gapMedian: median(restGaps) } },
        boxes: await page.evaluate(() => window.__r3Boxes()),
        series: phase.map((f) => ({ ft: f.ft, fc: f.fc, rc: f.rc, n: f.n, ws: f.ws, os: f.os, mv: f.moving, sw: f.sw, cw: f.cw })),
        before,
    };
}

async function grainCell(page, { layout, via, late = false }) {
    // late: every ResizeObserver report reaches its callback in the next frame's callback, as
    // WebKit at times delivers the ruler's report a frame after the switch has painted.
    if (late)
        await page.addInitScript(() => {
            const Native = window.ResizeObserver;
            window.ResizeObserver = class extends Native {
                constructor(callback) {
                    super((entries, observer) => requestAnimationFrame(() => callback(entries, observer)));
                }
            };
        });
    await ready(page, `am=r3-fold&layout=${layout}&w=1088&fig=138`);
    await sleep(800);
    const bound = (await page.evaluate(() => window.__r3Bound)).dock;
    const phases = {};
    phases.grainFold = await foldPhase(page, "() => window.__r3Fig(150)", { bound, via });
    phases.grainBack = await foldPhase(page, "() => window.__r3Fig(138)", { bound, via });
    const held = Object.values(phases).every((p) => p.judged.held);
    return { layout, via, late, bound, phases, verdict: held ? "GREEN" : "RED" };
}

async function foldCostCell(page, layout) {
    await ready(page, `am=r3-fold&layout=${layout}&w=1100&fig=139`);
    await sleep(800);
    const bound = (await page.evaluate(() => window.__r3Bound)).dock;
    const phases = {};
    phases.fold = await foldPhase(page, "() => window.__r3Width(1088)", { bound, via: "resize" });
    phases.back = await foldPhase(page, "() => window.__r3Width(1100)", { bound, via: "resize" });
    const held = Object.values(phases).every((p) => p.judged.held);
    return { layout, bound, phases, verdict: held ? "GREEN" : "RED" };
}

// ── the grow ───────────────────────────────────────────────────────────────────────────
async function growCell(page, kind, busy = 0) {
    const knob = busy ? `&busy=${busy}` : "";
    if (kind === "small") await ready(page, `am=dialog&ox=40&oy=60${knob}`);
    else await ready(page, `am=sci-atlas&hold=1${knob}`);
    await page.evaluate(() => {
        window.__g = [];
        window.__gOn = true;
        const channel = new MessageChannel();
        let frameAt = 0;
        let callbackAt = 0;
        let fc = 0;
        channel.port1.onmessage = () => {
            const el = document.querySelector('[data-slot="dialog-content"]');
            const rc = performance.now() - callbackAt;
            if (!el) return window.__g.push({ ft: frameAt, fc, rc, gone: true });
            const r = el.getBoundingClientRect();
            window.__g.push({ ft: frameAt, fc, rc, x: r.x, y: r.y, w: r.width, h: r.height, o: Number(getComputedStyle(el).opacity), wc: getComputedStyle(el).willChange });
        };
        const loop = (ft) => {
            callbackAt = performance.now();
            frameAt = ft;
            fc += 1;
            channel.port2.postMessage(0);
            if (window.__gOn) requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    });
    await sleep(150);
    await page.click("#opener");
    const t0 = Date.now();
    let openMs = -1;
    for (;;) {
        await sleep(200);
        const tail = await page.evaluate(() => window.__g.slice(-10));
        const live = tail.filter((s) => !s.gone);
        const z = live.at(-1);
        if (live.length === 10 && Date.now() - t0 >= 1000 && live.every((s) => Math.abs(s.x - z.x) <= 0.5 && Math.abs(s.y - z.y) <= 0.5 && Math.abs(s.w - z.w) <= 0.5 && Math.abs(s.h - z.h) <= 0.5 && Math.abs(s.o - z.o) <= 0.002)) {
            openMs = Date.now() - t0;
            break;
        }
        if (Date.now() - t0 > 12000) break;
    }
    const mark = await page.evaluate(() => window.__g.length);
    await page.keyboard.press("Escape");
    const t1 = Date.now();
    for (;;) {
        await sleep(100);
        if (await page.evaluate(() => !document.querySelector('[data-slot="dialog-content"]'))) break;
        if (Date.now() - t1 > 8000) break;
    }
    await sleep(200);
    const samples = await page.evaluate(() => {
        window.__gOn = false;
        return window.__g;
    });
    const summarize = (fs) => {
        const present = fs.filter((s) => !s.gone);
        const moving = present.filter((s, i) => i > 0 && (Math.abs(s.x - present[i - 1].x) > 0.25 || Math.abs(s.w - present[i - 1].w) > 0.25 || Math.abs(s.h - present[i - 1].h) > 0.25 || Math.abs(s.o - present[i - 1].o) > 0.001));
        const gaps = moving.map((s) => {
            const j = present.indexOf(s);
            return s.ft - present[j - 1].ft;
        });
        const span = moving.length ? +(moving.at(-1).ft - present[present.indexOf(moving[0]) - 1].ft).toFixed(1) : 0;
        return {
            present: present.length,
            movingFrames: moving.length,
            movingSpanMs: span,
            gapMedian: median(gaps),
            gapMax: max(gaps),
            over34: gaps.filter((g) => g > 34).length,
            rcMedian: median(moving.map((s) => s.rc)),
            rcMax: max(moving.map((s) => s.rc)),
            willChange: [...new Set(present.map((s) => s.wc))],
        };
    };
    const open = summarize(samples.slice(0, mark));
    const close = summarize(samples.slice(mark));
    // The landing: from the plate's first frame to the first frame from which it stays within
    // half a pixel (and 0.002 of opacity) of where it rests, which is the clock the spring
    // kept on this page's frames.
    const shown = samples.slice(0, mark).filter((s) => !s.gone);
    const z = shown.at(-1);
    const near = (s) => z && Math.abs(s.x - z.x) <= 0.5 && Math.abs(s.y - z.y) <= 0.5 && Math.abs(s.w - z.w) <= 0.5 && Math.abs(s.h - z.h) <= 0.5 && Math.abs(s.o - z.o) <= 0.002;
    let landAt = shown.length - 1;
    while (landAt > 0 && near(shown[landAt - 1])) landAt -= 1;
    open.landMs = shown.length ? +(shown[landAt].ft - shown[0].ft).toFixed(1) : null;
    open.landFrames = landAt;
    const restGaps = samples.slice(Math.max(0, mark - 12), mark).map((s, i, a) => (i ? s.ft - a[i - 1].ft : null)).filter((g) => g != null);
    return { kind, openMs, open, close, restGapMedian: median(restGaps) };
}

// ── the raster count ─────────────────────────────────────────────────────────────────
async function rasterCell(page, kind, browser) {
    if (kind === "small") await ready(page, "am=dialog&ox=40&oy=60");
    else await ready(page, "am=sci-atlas&hold=1");
    await sleep(300);
    await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "cc", "viz"] });
    await page.evaluate(() => console.timeStamp("r4-click"));
    await page.click("#opener");
    await sleep(1600);
    const buffer = await browser.stopTracing();
    const raw = JSON.parse(buffer.toString("utf8"));
    const events = Array.isArray(raw) ? raw : raw.traceEvents;
    const mark = events.find((e) => e.name === "TimeStamp" && e.args?.data?.message === "r4-click");
    const t0 = mark ? mark.ts : Math.min(...events.filter((e) => e.ts > 0).map((e) => e.ts));
    const names = {};
    for (const e of events) if (/raster|drawframe|paint/i.test(e.name) && (e.ph === "X" || e.ph === "B" || e.ph === "I" || e.ph === "i")) names[e.name] = (names[e.name] ?? 0) + 1;
    const bucket = (re) => {
        const b = Array.from({ length: 16 }, () => 0);
        for (const e of events) {
            if (!re.test(e.name) || !(e.ph === "X" || e.ph === "B" || e.ph === "I" || e.ph === "i")) continue;
            const at = (e.ts - t0) / 1000;
            if (at >= 0 && at < 1600) b[Math.floor(at / 100)] += 1;
        }
        return b;
    };
    return {
        kind,
        marked: !!mark,
        names,
        raster: bucket(/^RasterTask$/),
        drawn: bucket(/^(DrawFrame|Graphics\.Pipeline\.DrawAndSwap|Display::DrawAndSwap)$/),
        paint: bucket(/^Paint$/),
    };
}

const browserType = engine === "webkit" ? webkit : chromium;
const results = { engine, lane, trees, at: new Date().toISOString(), cells: {} };
const browser = await browserType.launch({
    headless: true,
    args: lane === "gpu" ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : [],
});
results.version = browser.version();
try {
    for (const { cell, tree } of runs) {
        base = `http://127.0.0.1:${trees[tree]}/`;
        const phone = cell.endsWith("-390");
        const context = await browser.newContext({
            viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 },
            deviceScaleFactor: 1,
        });
        const errors = [];
        try {
            const page = await context.newPage();
            page.on("pageerror", (e) => errors.push(String(e)));
            page.on("console", (m) => {
                if (m.type() === "error" || /ResizeObserver/.test(m.text())) errors.push(`${m.type()}: ${m.text()}`.slice(0, 300));
            });
            let data;
            let m;
            if (cell === "sheet-390") data = await sheetCell(page, false);
            else if (cell === "sheet-heavy-390") data = await sheetCell(page, true);
            else if ((m = /^grain-(task|raf)-\d+-1440$/.exec(cell))) data = await grainCell(page, { layout: "glass", via: m[1] });
            else if (/^grain-atlas-\d+-1440$/.test(cell)) data = await grainCell(page, { layout: "atlas", via: "task" });
            else if (/^grain-late-\d+-1440$/.test(cell)) data = await grainCell(page, { layout: "glass", via: "task", late: true });
            else if ((m = /^foldcost-(glass|atlas)(?:-\d+)?-1440$/.exec(cell))) data = await foldCostCell(page, m[1]);
            else if ((m = /^grow-(small|atlas)(?:-busy(\d+))?(?:-\d+)?-1440$/.exec(cell))) data = await growCell(page, m[1], Number(m[2] ?? 0));
            else if ((m = /^raster-(small|atlas)-1440$/.exec(cell))) data = await rasterCell(page, m[1], browser);
            else throw new Error(`unknown cell ${cell}`);
            data.renderer = await renderer(page);
            results.cells[`${cell}@${tree}`] = { ...data, errors, at: new Date().toISOString() };
            console.log(`${cell}@${tree}`, data.verdict ?? "read", data.renderer);
            writeFileSync(out, JSON.stringify(results, null, 1));
        } catch (e) {
            results.cells[`${cell}@${tree}`] = { error: String(e?.stack ?? e), errors };
            console.log(`${cell}@${tree}`, "ERROR", String(e));
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
