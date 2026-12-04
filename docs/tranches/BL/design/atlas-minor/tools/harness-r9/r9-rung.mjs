// r9-rung.mjs (round 9): a detented Sheet's rung change across a long frame, on ?am=r9-rung (a
// bottom Sheet at detents [0.5, 1] at 390 × 844). M-5's detent half: the rung leg rides the
// engine's spring (`dock`) on the page's frames, now stepped by the frame's interval held to one
// 30 Hz frame. Cells:
//   rung        open at 0.5, rest; the rung goes to 1; rest.
//   rung-stall  the same, with the main thread held 120 ms in the frame after the change starts.
//   rung-busy   the same, with every frame held 25 ms (a page painting at about 30 Hz).
// Read on every frame after its rendering update: the sheet's top and height. The summary per
// cell: the change's length (first to last moving frame), its frames, the largest step between
// two frames with its interval, the step across the stall, and what the `dock` spring covers
// of this travel in 33.3 ms at its fastest (the most one frame may move it on the 30 Hz clock).
// One browser per run, a new context per cell, both closed in finally.
//   node r9-rung.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [cells]
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { SpringProgress } from "@mkbabb/keyframes.js";

const [engine, portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const cells = cellArg ? cellArg.split(",") : ["rung", "rung-stall", "rung-busy"];
const launcher = engine === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const VIEW = { width: 390, height: 844 };

// The dock row (springPresets.ts: response 0.3, ζ 0.88) from 0.5 to 1 of the screen's height:
// the most it covers in one 33.3 ms span, in px.
function dockSpan(ms) {
    const s = new SpringProgress({ response: 0.3, dampingFraction: 0.88, initial: 0.5, initialVelocity: 0, respectReducedMotion: false });
    s.target = 1;
    const xs = [0.5];
    for (let i = 0; i < 2000 && !s.settled; i++) xs.push(s.tickDt(1));
    s.dispose();
    let most = 0;
    const k = Math.round(ms);
    for (let i = 0; i + k < xs.length; i++) most = Math.max(most, xs[i + k] - xs[i]);
    return most * VIEW.height;
}

const SAMPLER = `(() => {
  window.__rs = []; window.__rOn = true; let fc = 0;
  const loop = (ft) => { const n = ++fc; setTimeout(() => {
    const el = document.querySelector('[data-slot="sheet-content"]');
    const r = el ? el.getBoundingClientRect() : null;
    window.__rs.push({ ft, n, t: performance.now(), top: r ? r.top : null, h: r ? r.height : null });
  }, 0); if (window.__rOn) requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})()`;

async function settled(page, ms = 4000) {
    const t0 = Date.now();
    for (;;) {
        await sleep(150);
        const ok = await page.evaluate(() => {
            const l = window.__rs.slice(-10);
            return l.length === 10 && l.every((s) => s.h != null && Math.abs(s.h - l[9].h) < 0.5 && Math.abs(s.top - l[9].top) < 0.5);
        });
        if (ok || Date.now() - t0 > ms) return ok;
    }
}

async function run(browser, port, cell) {
    const context = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1 });
    try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        const busy = cell === "rung-busy" ? "&busy=25" : "";
        await page.goto(`http://127.0.0.1:${port}/?am=r9-rung${busy}`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        await page.evaluate(SAMPLER);
        await page.evaluate(() => document.getElementById("opener").click());
        const opened = await settled(page);
        const before = await page.evaluate(() => window.__rs.at(-1));
        const t0 = await page.evaluate((stall) => {
            const t = performance.now();
            if (stall) window.__r9Stall(120);
            window.__r9Rung(1);
            return t;
        }, cell === "rung-stall");
        const rested = await settled(page);
        const samples = await page.evaluate(() => { window.__rOn = false; return window.__rs; });
        await page.keyboard.press("Escape");
        await sleep(800);
        const leaves = await page.evaluate(() => window.__r9Leaves);
        const after = samples.filter((s) => s.t >= t0 && s.h != null).sort((a, b) => a.n - b.n);
        const moving = [];
        let largest = null;
        for (let i = 1; i < after.length; i++) {
            const px = Math.abs(after[i].h - after[i - 1].h);
            const ms = after[i].ft - after[i - 1].ft;
            if (px > 0.5) moving.push(i);
            if (!largest || px > largest.px) largest = { px: +px.toFixed(1), ms: +ms.toFixed(1), from: +after[i - 1].h.toFixed(1), to: +after[i].h.toFixed(1) };
        }
        const span = moving.length ? { ms: Math.round(after[moving.at(-1)].ft - after[moving[0] - 1].ft), frames: moving.length } : null;
        let stall = null;
        if (cell === "rung-stall") {
            for (let i = 1; i < after.length; i++) {
                const ms = after[i].ft - after[i - 1].ft;
                if (ms >= 100) { stall = { ms: +ms.toFixed(1), px: +Math.abs(after[i].h - after[i - 1].h).toFixed(1), from: +after[i - 1].h.toFixed(1), to: +after[i].h.toFixed(1) }; break; }
            }
        }
        return { cell, opened, rested, before: before && { top: before.top, h: before.h }, end: after.at(-1) && { top: after.at(-1).top, h: after.at(-1).h }, span, largest, stall, leaves, errors,
            series: after.map((s) => [Math.round(s.ft - after[0].ft), +s.h.toFixed(1)]) };
    } finally {
        await context.close();
    }
}

const result = { engine, allow33: +dockSpan(1000 / 30).toFixed(1), allow17: +dockSpan(1000 / 60).toFixed(1), cells: {} };
const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const [tree, port] of Object.entries(trees)) {
        for (const cell of cells) {
            const key = `${cell}@${tree}`;
            try {
                const r = await run(browser, port, cell);
                result.cells[key] = r;
                console.log(key, JSON.stringify({ ...r, series: undefined }));
            } catch (err) {
                result.cells[key] = { error: String(err?.stack ?? err) };
                console.log(key, "ERROR", String(err));
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result));
    console.log("wrote", out, "allow33", result.allow33, "allow17", result.allow17);
}
