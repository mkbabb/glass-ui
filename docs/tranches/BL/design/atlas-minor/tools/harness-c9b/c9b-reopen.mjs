// c9b-reopen.mjs (critic, round 9, second round): the round-9 critic's k9-reopen.mjs with more
// cells: a second close and reopen, a reopen at the close's first frame and at its end, a reopen
// whose body leaves again, and the critic's two cells on a dark page.
// The scrim when a dialog whose plate waited for its body is closed
// while the scrim's lead is still ahead of the plate, then opened again before the close ends. On
// ?am=c7-zero (a plate with no padding, border or gap, whose body the probe renders). Every step is
// timed in the page from the press, so the probe's round trips add nothing.
//   node k9-reopen.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [cells]
// Cells (each also -rm, under prefers-reduced-motion):
//   grow-close   the body 150 ms after the press, the close at 200 (the plate growing under a lead
//                still ahead of it), the reopen at 270, then rest.
//   held-close   the close at 150 ms (no body yet), the body at 220 (during the close), the reopen
//                at 280, then rest.
//   control      the body at the press, the close at 400 ms, the reopen at 470, then rest.
//   bounce       grow-close, then a second close at 330 ms and a second reopen at 400.
//   early        the body at 150 ms, the close at 200, the reopen at 217 (the close's first frame).
//   late         the body at 150 ms, the close at 200, the reopen at 420 (near the close's end).
//   collapse     grow-close, then the body leaves at 300 ms and comes back at 520.
//   -dark (before -rm): the context's colour scheme dark (the page then carries .dark).
// The summary reads after the last reopen; for bounce also from the first reopen to the second close.
// Read on every frame after its rendering update: the scrim's opacity, the plate's opacity. The
// summary: after the reopen, the scrim's longest stop (frames over which it moves 0.002 or less
// while it is between 0.03 and 0.97), its value and length, any fall, and when it reaches 0.99.
// One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const kinds = ["bounce", "early", "late", "collapse", "grow-close-dark", "held-close-dark"];
const cells = cellArg ? cellArg.split(",") : [...kinds, ...kinds.map((c) => `${c}-rm`)];
const launcher = engine === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PLAN = {
    "grow-close": { body0: 0, steps: [[150, "body"], [200, "close"], [270, "reopen"]] },
    "held-close": { body0: 0, steps: [[150, "close"], [220, "body"], [280, "reopen"]] },
    control: { body0: 1, steps: [[400, "close"], [470, "reopen"]] },
    bounce: { body0: 0, steps: [[150, "body"], [200, "close"], [270, "reopen"], [330, "close"], [400, "reopen"]] },
    early: { body0: 0, steps: [[150, "body"], [200, "close"], [217, "reopen"]] },
    late: { body0: 0, steps: [[150, "body"], [200, "close"], [420, "reopen"]] },
    collapse: { body0: 0, steps: [[150, "body"], [200, "close"], [270, "reopen"], [300, "unbody"], [520, "body"]] },
};

const SAMPLER = `(() => {
  window.__cs = []; window.__cOn = true; let fc = 0;
  const read = (ft, n) => {
    const el = document.querySelector('[data-slot="dialog-content"]');
    const sc = document.querySelector('.bg-overlay-scrim');
    const so = sc ? Number(getComputedStyle(sc).opacity) : null;
    const o = el ? Number(getComputedStyle(el).opacity) : null;
    const h = el ? el.getBoundingClientRect().height : null;
    window.__cs.push({ ft, n, t: performance.now(), so, o, h });
  };
  const loop = (ft) => { const n = ++fc; setTimeout(() => read(ft, n), 0); if (window.__cOn) requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})()`;

async function run(browser, port, cell) {
    const reduced = /-rm$/.test(cell);
    const dark = /-dark(-rm)?$/.test(cell);
    const kind = cell.replace(/-rm$/, "").replace(/-dark$/, "");
    const plan = PLAN[kind];
    if (!plan) throw new Error(`unknown cell ${cell}`);
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference", colorScheme: dark ? "dark" : "light" });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        await page.goto(`http://127.0.0.1:${port}/?am=c7-zero&body0=${plan.body0}&ox=40&oy=60`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        await page.evaluate(SAMPLER);
        await sleep(100);
        await page.evaluate((steps) => {
            const t0 = performance.now();
            window.__cm = [["open", t0]];
            const act = {
                body: () => window.__c7Body(true),
                unbody: () => window.__c7Body(false),
                close: () => window.__c7Close(),
                reopen: () => document.getElementById("opener").click(),
            };
            document.getElementById("opener").click();
            for (const [ms, what] of steps)
                setTimeout(() => { window.__cm.push([what, performance.now()]); act[what](); }, Math.max(0, t0 + ms - performance.now()));
        }, plan.steps);
        await sleep(plan.steps.at(-1)[0] + 1600);
        const { samples, marks, isDark } = await page.evaluate(() => { window.__cOn = false; return { samples: window.__cs, marks: window.__cm, isDark: document.documentElement.classList.contains("dark") }; });
        await page.evaluate(() => window.__c7Close());
        await sleep(600);
        return { isDark, ...summarize(cell, samples.sort((a, b) => a.n - b.n), marks, errors) };
    } finally {
        await context.close();
    }
}

function summarize(cell, samples, marks, errors) {
    const t0 = marks[0][1];
    const at = {};
    for (const [l, t] of marks) at[l in at ? `${l}2` : l] = Math.round(t - t0);
    const reopens = marks.filter(([l]) => l === "reopen").map(([, t]) => t);
    const closes = marks.filter(([l]) => l === "close").map(([, t]) => t);
    const reopenT = reopens.at(-1);
    const out = { cell, marks: at, afterReopen: windowRead(samples, t0, reopenT, Infinity), errors };
    if (reopens.length > 1) out.firstReopen = windowRead(samples, t0, reopens[0], closes[1]);
    out.trace = samples.filter((s) => s.t >= t0 && s.t - t0 < (at.reopen2 ?? at.reopen ?? 0) + 500).map((s) => [Math.round(s.t - t0), s.so == null ? null : +s.so.toFixed(3), s.o == null ? null : +s.o.toFixed(3)]);
    return out;
}

function windowRead(samples, t0, fromT, toT) {
    const after = samples.filter((s) => fromT != null && s.t >= fromT && s.t < toT);
    let stop = null, run = null, falls = 0, maxStep = 0;
    for (let i = 1; i < after.length; i++) {
        const a = after[i - 1].so ?? 0, b = after[i].so ?? 0;
        maxStep = Math.max(maxStep, Math.abs(b - a));
        if (b < a - 0.002) falls++;
        const still = Math.abs(b - a) <= 0.002 && a > 0.03 && a < 0.97;
        if (still) {
            run ??= { from: Math.round(after[i - 1].t - t0), value: +a.toFixed(3), frames: 1 };
            run.frames += 1;
        } else if (run) {
            run.lasts = Math.round(after[i].t - t0) - run.from;
            if (!stop || run.lasts > stop.lasts) stop = run;
            run = null;
        }
    }
    if (run) { run.lasts = Math.round(after.at(-1).t - t0) - run.from; run.open = true; if (!stop || run.lasts > stop.lasts) stop = run; }
    const full = after.find((s) => (s.so ?? 0) >= 0.99);
    return { stop, falls, maxStep: +maxStep.toFixed(3), full99: full ? Math.round(full.t - t0) : null };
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
                console.log(key, JSON.stringify({ isDark: r.isDark, marks: r.marks, after: r.afterReopen, first: r.firstReopen, errors: r.errors }));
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
