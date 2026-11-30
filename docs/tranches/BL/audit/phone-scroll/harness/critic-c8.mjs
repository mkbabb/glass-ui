// critic-c8.mjs — the round-8 critic's lane on cure.patch: the floor a detented sheet's dim and
// side plate take on the way in and out, read on every animation frame while the host moves its
// ladder around the open and the close (this critic's page, ?c8=1&c=floor).
//
//   node critic-c8.mjs <chromium|webkit> <port> <out.json> floor
//
// Cells (a modal bottom sheet on [0.55, 1] at 390x844 by a mouse, unless named otherwise):
//   lower-close80, lower-close200  the host lowers its first rung and its model to 0.3 at the
//       open's 12th frame and closes it 80 or 200 ms later, while the floor still travels;
//   lower-twice    to 0.4 at the 6th frame, then to 0.3 at the 10th;
//   lower-raise    to 0.3 at the 6th frame, then back to [0.55, 1] with its model at 1 at the
//       14th (Home Assistant's `fit` when a body loaded on demand outgrows the lower rung);
//   reopen-mid     to 0.3 at the 12th frame, closed 60 ms later, opened again 200 ms after the
//       close, while it leaves;
//   leave-lower-reopen  opened and left at rest, closed, its first rung and model set to 0.3
//       60 ms into the exit, and opened again 150 ms after the close; read 1.6 s on;
//   side-lower     a right detented modal sheet at 1440x900, to 0.3 at the 8th frame;
//   side-leave-lower-reopen  the same as leave-lower-reopen on that right sheet, at 1440x900;
//   rm-lower       lower-close80's open under the context's reduced motion, no close.
// Read: per frame, the scrim's opacity (the product of its and its ancestors' opacity), the
// plate's px on screen along its axis, the frost sampler's, `--detent-t` and `data-past-edge`;
// the largest change of the scrim between two frames; the largest rise of the scrim after the
// close; the scrim and the plate at rest; the scrim's cuts (from under 0.02 to 0.1 or more in
// one frame, or back).
//
// One browser per run, a new context per cell, each closed in finally.
// Under the guard: guarded [--exclusive webkit] --timeout 30 -- node critic-c8.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DEV = {
    desk: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
    phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
    "phone-rm": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: "reduce" },
};

function sampler() {
    window.__f = [];
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
            const c = getComputedStyle(n);
            if (c.display === "none" || c.visibility === "hidden") return 0;
            o *= Number(c.opacity);
        }
        return o;
    };
    const box = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * 10) / 10);
    };
    const tick = (t) => {
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const halo = document.querySelector('[data-slot="glass-graded-halo"]');
        const scrim = document.querySelector(".bg-overlay-scrim");
        window.__f.push({
            t,
            p: box(plate),
            h: box(halo),
            s: scrim ? Math.round(eff(scrim) * 1000) / 1000 : null,
            pe: plate ? plate.hasAttribute("data-past-edge") : undefined,
            dt: plate ? plate.style.getPropertyValue("--detent-t") : undefined,
            cw: document.documentElement.clientWidth,
            ch: document.documentElement.clientHeight,
        });
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const span1 = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
const on = (b, f, axis) => (b ? Math.round(axis === "x" ? span1(b[0], b[2], 0, f.cw) : span1(b[1], b[3], 0, f.ch)) : null);
const r3 = (v) => Math.round(v * 1000) / 1000;

async function cell(browser, dev, query, axis) {
    const t0 = Date.now();
    const context = await browser.newContext(DEV[dev]);
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        await page.goto(`http://127.0.0.1:${port}/?c8=1&c=floor&${query}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
        await sleep(300);
        const trig = await page.evaluate(() => {
            const r = document.querySelector('[data-testid="trigger"]').getBoundingClientRect();
            return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
        });
        await page.evaluate(sampler);
        await sleep(60);
        await page.mouse.click(trig[0], trig[1]);
        const long = /closeAt|reopen/.test(query);
        await sleep(long ? 3600 : 2400);
        const fs = await page.evaluate(() => window.__f);
        const marks = await page.evaluate(() => window.__c8);
        const at = (m) => {
            const mk = marks.find((x) => x.m === m);
            return mk ? fs.findIndex((f) => f.t >= mk.t) : -1;
        };
        const seq = fs.map((f) => ({ t: f.t, s: f.s ?? 0, shown: f.p !== null, p: on(f.p, f, axis), h: on(f.h, f, axis), pe: f.pe ? 1 : 0, dt: f.dt }));
        const from = seq.findIndex((f) => f.shown);
        const iOpen = Math.max(0, from);
        const idx = { open: iOpen, write: at("write"), write2: at("write2"), close: at("close"), leaveWrite: at("leave-write"), reopen: at("reopen") };
        let big = 0;
        let bigAt = -1;
        for (let i = iOpen + 1; i < seq.length; i++) {
            const d = Math.abs(seq[i].s - seq[i - 1].s);
            if (d > big) {
                big = d;
                bigAt = i - iOpen;
            }
        }
        let riseAfterClose = 0;
        if (idx.close > 0) {
            const end = idx.reopen > 0 ? idx.reopen : seq.length;
            for (let i = idx.close + 1; i < end; i++) riseAfterClose = Math.max(riseAfterClose, seq[i].s - seq[i - 1].s);
        }
        const cuts = [];
        for (let i = iOpen + 1; i < seq.length; i++) {
            const a = seq[i - 1].s;
            const b = seq[i].s;
            if (a < 0.02 && b >= 0.1) cuts.push(`appears ${b} @${i - iOpen}`);
            if (a >= 0.1 && b < 0.02) cuts.push(`vanishes ${a} @${i - iOpen}`);
        }
        let plateStep = 0;
        for (let i = iOpen + 1; i < seq.length; i++)
            if (seq[i].p !== null && seq[i - 1].p !== null) plateStep = Math.max(plateStep, Math.abs(seq[i].p - seq[i - 1].p));
        let gap = 0;
        for (let i = iOpen; i < seq.length; i++) if (seq[i].p !== null && seq[i].h !== null) gap = Math.max(gap, Math.abs(seq[i].p - seq[i].h));
        const last = seq[seq.length - 1];
        const around = (i) => (i < 0 ? null : seq.slice(Math.max(iOpen, i - 3), i + 5).map((f) => [f.p, f.s]));
        return {
            frames: seq.length - iOpen,
            idx: Object.fromEntries(Object.entries(idx).map(([k, v]) => [k, v < 0 ? null : v - iOpen])),
            firstScrim: seq[iOpen]?.s ?? null,
            largestScrimStep: r3(big),
            largestStepAt: bigAt,
            riseAfterClose: r3(riseAfterClose),
            cuts,
            largestPlateStep: plateStep,
            largestPlateSamplerGap: gap,
            aroundWrite: around(idx.write),
            aroundWrite2: around(idx.write2),
            aroundClose: around(idx.close),
            aroundReopen: around(idx.reopen),
            atEnd: { shown: last.shown, px: last.p, sampler: last.h, scrim: last.s, pastEdge: last.pe, t: last.dt },
            scrim: seq.slice(iOpen).map((f) => f.s),
            px: seq.slice(iOpen).map((f) => f.p),
            pastEdge: seq.slice(iOpen).map((f) => f.pe).join(""),
            pageErrors: errors,
            cellMs: Date.now() - t0,
        };
    } catch (e) {
        return { error: String(e).slice(0, 300), cellMs: Date.now() - t0 };
    } finally {
        await context.close();
    }
}

const CELLS = [
    ["lower-close80", "phone", "to=0.3&late=12&close=80", "y"],
    ["lower-close200", "phone", "to=0.3&late=12&close=200", "y"],
    ["lower-twice", "phone", "to=0.4&late=6&to2=0.3&late2=10", "y"],
    ["lower-raise", "phone", "to=0.3&late=6&to2=0.55&late2=14&rung2=1", "y"],
    ["reopen-mid", "phone", "to=0.3&late=12&close=60&reopen=200", "y"],
    ["leave-lower-reopen", "phone", "closeAt=0&leaveTo=0.3&leaveAfter=60&reopen=150", "y"],
    ["side-lower", "desk", "side=right&to=0.3&late=8", "x"],
    ["side-leave-lower-reopen", "desk", "side=right&closeAt=0&leaveTo=0.3&leaveAfter=60&reopen=150", "x"],
    ["rm-lower", "phone-rm", "to=0.3&late=4", "y"],
];

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const result = { engine, port, lane, browser: browser.version(), at: new Date().toISOString(), cells: {} };
try {
    if (lane !== "floor") throw new Error(`no lane ${lane}`);
    const runs = Number(process.env.C8_RUNS ?? "2");
    for (let run = 1; run <= runs; run += 1)
        for (const [id, dev, q, axis] of CELLS) {
            const r = await cell(browser, dev, q, axis);
            result.cells[`${id}#${run}`] = r;
            const { scrim, px, ...brief } = r;
            console.log(engine, `${id}#${run}`, JSON.stringify(brief));
        }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
