// s4-probe.mjs: the round-3 SCI critic's cells, on one tree, in one engine.
//   node s4-probe.mjs <chromium|webkit> <port> <out.json> [cells]
// Cells (see S4Page.vue):
//   ch-1440       atlas's layout in Plex with the note's step 3 widths at figureCh 18: does each
//                 head cell sit over its body cells, and does the ruler count what is drawn?
//   ch8-1440      the same at figureCh 8, where 9rem holds every figure column
//   jump-1440     a fit table, host 1100 -> 700 in one step (7 columns to 4), then back
//   reverse-1440  host 1100 -> 1088 -> (150 ms) 1100 -> (150 ms) 1088, then settle
//   mixed-1440    host 1100 -> 1088, and 120 ms into the fold every figure column re-declared
//                 139 -> 150 px; then 150 -> 139 px and 1100 together
// Every frame is read after its rendering update. One browser per run, a new context per
// cell, each context and the browser closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["ch-1440", "ch8-1440", "jump-1440", "reverse-1440", "mixed-1440"];
const cells = cellArg ? cellArg.split(",") : ALL;
const base = `http://127.0.0.1:${port}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ready(page, query) {
    await page.goto(`${base}?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
    const error = await page.evaluate(() => window.__amError ?? null);
    if (error) throw new Error(`page error: ${error}`);
}

async function chCell(page, fc) {
    await ready(page, `am=s4-ch&w=1440&fc=${fc}`);
    await page.evaluate(() => Promise.all([400, 500, 600].map((w) => document.fonts.load(`${w} 14px "IBM Plex Sans"`))));
    await sleep(800);
    const a = await page.evaluate(() => window.__s4Align());
    const offs = a.columns.filter((c) => c.body).map((c) => ({
        label: c.label,
        dx: +(c.body[0] - c.head[0]).toFixed(2),
        dw: +(c.body[1] - c.head[1]).toFixed(2),
        ruler: c.ruler,
        head: c.head[1],
    }));
    const worst = offs.reduce((m, o) => Math.max(m, Math.abs(o.dx), Math.abs(o.dw)), 0);
    return { ...a, offs, worst, verdict: worst <= 0.5 ? "ALIGNED" : "MISALIGNED" };
}

const same = (a, b) => a.ls.join() === b.ls.join() && a.mv === b.mv && a.ws.every((w, i) => Math.abs(w - b.ws[i]) <= 0.01);
async function steady(page, minMs, maxMs) {
    const t0 = Date.now();
    for (;;) {
        await sleep(150);
        const { tail } = await page.evaluate(() => window.__s4Peek());
        if (tail.length >= 12 && Date.now() - t0 >= minMs && tail.every((s) => same(s, tail.at(-1)) && s.mv === 0)) return Date.now() - t0;
        if (Date.now() - t0 > maxMs) return -1;
    }
}

/** Every step between two painted frames, column by column (matched by label): the largest
 *  width step and opacity step, whether the host moved in it, and any column that left or
 *  arrived, with the width and opacity it had on its last or first frame. A "cut" is a
 *  column that loses more than 20 px in one step while still more than half opaque. */
function judge(frames) {
    const steps = [];
    const cuts = [];
    const gone = [];
    const came = [];
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1];
        const b = frames[i];
        const spanned = Math.max(1, (b.fc ?? 0) - (a.fc ?? 0));
        const host = a.host !== b.host || a.cw !== b.cw;
        let dw = 0;
        let dwAt = "";
        let dop = 0;
        a.ls.forEach((label, ai) => {
            const bi = b.ls.indexOf(label);
            if (bi < 0) {
                gone.push({ ft: b.ft, label, width: a.ws[ai], o: a.os[ai], host });
                if (a.ws[ai] > 1.5) cuts.push({ ft: b.ft, label, from: a.ws[ai], to: 0, o: a.os[ai], host, left: true });
                return;
            }
            const d = Math.abs(b.ws[bi] - a.ws[ai]);
            if (d > dw) {
                dw = d;
                dwAt = label;
            }
            dop = Math.max(dop, Math.abs(b.os[bi] - a.os[ai]));
            if (a.ws[ai] - b.ws[bi] > 20 && b.os[bi] > 0.5) cuts.push({ ft: b.ft, label, from: a.ws[ai], to: b.ws[bi], o: b.os[bi], host });
        });
        b.ls.forEach((label, bi) => {
            if (!a.ls.includes(label)) {
                came.push({ ft: b.ft, label, width: b.ws[bi], o: b.os[bi], host });
                if (b.ws[bi] > 1.5) cuts.push({ ft: b.ft, label, from: 0, to: b.ws[bi], o: b.os[bi], host, arrived: true });
            }
        });
        steps.push({ ft: b.ft, ms: +(b.ft - a.ft).toFixed(1), frames: spanned, host, dw: +dw.toFixed(2), at: dwAt, dop: +dop.toFixed(3), perFrame: +(dw / spanned).toFixed(2) });
    }
    const overflow = frames.filter((f) => f.sw != null && f.sw > f.cw + 1).map((f) => ({ ft: f.ft, sw: f.sw, cw: f.cw }));
    const unhosted = steps.filter((s) => !s.host);
    return {
        frames: frames.length,
        moving: frames.filter((f) => f.mv > 0).length,
        overflow,
        cuts,
        gone,
        came,
        largestPerFrame: unhosted.reduce((m, s) => (s.perFrame > (m?.perFrame ?? -1) ? s : m), null),
        largestOpacityPerFrame: unhosted.reduce((m, s) => Math.max(m, s.dop / s.frames), 0),
        hostSteps: steps.filter((s) => s.host),
    };
}

async function phase(page, act, settle = true) {
    await page.evaluate(() => window.__s4Start());
    await sleep(120);
    const before = (await page.evaluate(() => window.__s4Peek())).tail.at(-1);
    await act();
    const settleMs = settle ? await steady(page, 600, 8000) : -2;
    const frames = await page.evaluate(() => window.__s4Stop());
    const start = frames.findIndex((f) => !same(f, before));
    const series = start < 0 ? [] : frames.slice(Math.max(0, start - 1));
    return { settleMs, judged: judge(series), series };
}

async function foldCell(page, kind) {
    await ready(page, "am=s4-fold&w=1100&fig=139");
    await sleep(600);
    const set = (w) => page.evaluate((x) => window.__s4Width(x), w);
    const fig = (px) => page.evaluate((x) => window.__s4Fig(x), px);
    const phases = {};
    if (kind === "jump") {
        phases.in = await phase(page, () => set(700));
        phases.out = await phase(page, () => set(1100));
    } else if (kind === "reverse") {
        phases.zigzag = await phase(page, async () => {
            await set(1088);
            await sleep(150);
            await set(1100);
            await sleep(150);
            await set(1088);
        });
        phases.back = await phase(page, () => set(1100));
    } else if (kind === "mixed") {
        phases.foldThenGrain = await phase(page, async () => {
            await set(1088);
            await sleep(120);
            await fig(150);
        });
        phases.bothBack = await phase(page, async () => {
            await fig(139);
            await set(1100);
        });
    }
    const folded = await page.evaluate(() => window.__s4Folded);
    return { phases, folded };
}

const browserType = engine === "webkit" ? webkit : chromium;
const results = { engine, port, at: new Date().toISOString(), cells: {} };
const browser = await browserType.launch({ headless: true });
results.version = browser.version();
try {
    for (const cell of cells) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
        const errors = [];
        try {
            const page = await context.newPage();
            page.on("pageerror", (e) => errors.push(String(e)));
            page.on("console", (m) => {
                if (m.type() === "error") errors.push(`error: ${m.text()}`.slice(0, 300));
            });
            let data;
            if (cell === "ch-1440") data = await chCell(page, 18);
            else if (cell === "ch8-1440") data = await chCell(page, 8);
            else data = await foldCell(page, cell.replace("-1440", ""));
            results.cells[cell] = { ...data, errors };
            const brief = data.verdict ?? Object.entries(data.phases).map(([k, p]) => `${k}: moving ${p.judged.moving}, overflow ${p.judged.overflow.length}, cuts ${p.judged.cuts.length}, largest ${p.judged.largestPerFrame?.perFrame}px/frame`).join("; ");
            console.log(cell, brief);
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
