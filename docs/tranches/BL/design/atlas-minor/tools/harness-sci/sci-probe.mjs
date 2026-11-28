// sci-probe.mjs: the SCI critic's round-2 cells, on one tree, in one engine.
//   node sci-probe.mjs <chromium|webkit> <port> <out.json> [cells]
// Cells: atlas-1440, atlas-hold-1440, fit-1440, sheet-390, interrupt-1440 (see app/SciPage.vue).
// Every reading of motion is taken twice per frame: in the rAF callback ("pre") and in a task
// posted from it, after the frame's rendering update ("post", what the frame painted).
// One browser per run, a new context per cell, each context and the browser closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, cellArg] = process.argv.slice(2);
const ALL = ["atlas-1440", "atlas-hold-1440", "fit-1440", "sheet-390", "interrupt-1440"];
const cells = cellArg ? cellArg.split(",") : ALL;
const base = `http://127.0.0.1:${port}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ready(page, query) {
    await page.goto(`${base}?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
    const error = await page.evaluate(() => window.__amError ?? null);
    if (error) throw new Error(`page error: ${error}`);
}
const peek = (page) => page.evaluate(() => window.__sciPeek());
async function waitSteady(page, keys, minMs, maxMs) {
    const t0 = Date.now();
    for (;;) {
        await sleep(200);
        const { tail } = await peek(page);
        const live = tail.filter((s) => !s.gone);
        if (live.length === 10 && Date.now() - t0 > minMs) {
            const z = live.at(-1);
            if (live.every((s) => keys.every((k) => Math.abs((s[k] ?? 0) - (z[k] ?? 0)) <= (k === "o" ? 0.002 : 0.5)))) return Date.now() - t0;
        }
        if (Date.now() - t0 > maxMs) return -1;
    }
}
const cx = (r) => r.x + r.w / 2;
const cy = (r) => r.y + r.h / 2;

function plateSteps(list, opener, bound) {
    return list.slice(1).map((b, i) => {
        const a = list[i];
        return {
            ms: +(b.ft - a.ft).toFixed(1),
            centre: +Math.hypot(cx(b) - cx(a), cy(b) - cy(a)).toFixed(1),
            dw: +Math.abs(b.w - a.w).toFixed(1),
            dh: +Math.abs(b.h - a.h).toFixed(1),
            dop: +Math.abs(b.o - a.o).toFixed(3),
        };
    });
}
const worst = (steps, k) => steps.reduce((m, s) => (s[k] > (m?.[k] ?? -1) ? s : m), null);

async function dialogCell(page, query, opts = {}) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page, query);
    const opener = await page.evaluate(() => {
        const r = document.getElementById("opener").getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height };
    });
    const bound = await page.evaluate(() => window.__sciBound);
    await page.evaluate(() => window.__sciStart("plate"));
    await sleep(100);
    await page.click("#opener");
    const marks = {};
    if (opts.interrupt) {
        await sleep(150);
        marks.close1 = (await peek(page)).post;
        await page.keyboard.press("Escape");
        await sleep(120);
        marks.reopen = (await peek(page)).post;
        await page.mouse.click(opener.x + opener.w / 2, opener.y + opener.h / 2);
    }
    const openMs = await waitSteady(page, ["x", "y", "w", "h", "o"], 1000, 10000);
    marks.close = (await peek(page)).post;
    await page.keyboard.press("Escape");
    const t0 = Date.now();
    for (;;) {
        await sleep(100);
        const gone = await page.evaluate(() => !document.querySelector('[data-slot="dialog-content"]'));
        if (gone || Date.now() - t0 > 4000) break;
    }
    await sleep(300);
    const { pre, post } = await page.evaluate(() => window.__sciStop());
    const after = await page.evaluate(() => ({
        leave: window.__sciLeave ?? null,
        url: window.location.search,
        mounted: !!document.querySelector('[data-slot="dialog-content"]'),
    }));
    const firstLive = post.findIndex((s) => !s.gone);
    const rest = post.slice(0, marks.close).filter((s) => !s.gone).at(-1);
    const travel = rest ? Math.hypot(cx(rest) - cx(opener), cy(rest) - cy(opener)) : null;
    const share = (r) =>
        r && !r.gone && travel
            ? {
                  centreOfTravel: +(Math.hypot(cx(r) - cx(opener), cy(r) - cy(opener)) / travel).toFixed(3),
                  w: +r.w.toFixed(1),
                  h: +r.h.toFixed(1),
                  o: +r.o.toFixed(3),
              }
            : r;
    const closeFrames = post.slice(marks.close);
    const goneAt = closeFrames.findIndex((s) => s.gone);
    const closeLive = closeFrames.slice(0, goneAt < 0 ? closeFrames.length : goneAt).filter((s) => !s.gone);
    const openLive = post.slice(firstLive, marks.close).filter((s) => !s.gone);
    const openSteps = plateSteps(openLive, opener, bound);
    const closeSteps = plateSteps(closeLive, opener, bound);
    // Painted states the rAF reading saw but no post reading did: frames whose pre and post differ.
    const prePostDiff = pre
        .map((p, i) => [p, post[i]])
        .filter(([p, q]) => q && !p.gone && !q.gone && (Math.abs(p.w - q.w) > 1 || Math.abs(p.h - q.h) > 1 || Math.abs(p.o - q.o) > 0.01)).length;
    return {
        opener,
        bound,
        travel: travel && +travel.toFixed(1),
        rest: rest && { x: rest.x, y: rest.y, w: rest.w, h: rest.h, o: rest.o },
        openMs,
        firstPainted: share(post[firstLive]),
        firstPre: share(pre.find((s) => !s.gone)),
        openFrames: openLive.length,
        closeFramesPainted: closeLive.length,
        closeFirst: share(closeLive[0]),
        closeLast: share(closeLive.at(-1)),
        closeOpacities: closeLive.map((s) => +s.o.toFixed(3)),
        worstOpen: { centre: worst(openSteps, "centre"), dw: worst(openSteps, "dw"), dop: worst(openSteps, "dop") },
        worstClose: { centre: worst(closeSteps, "centre"), dw: worst(closeSteps, "dw"), dop: worst(closeSteps, "dop") },
        allSteps: opts.interrupt ? plateSteps(post.slice(firstLive).filter((s) => !s.gone), opener, bound) : undefined,
        marks,
        prePostDiff,
        after,
        post: post.map((s) => (s.gone ? [s.ft, "gone"] : [s.ft, +cx(s).toFixed(1), +cy(s).toFixed(1), +s.w.toFixed(1), +s.h.toFixed(1), +s.o.toFixed(3)])),
    };
}

async function fitCell(page) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page, "am=sci-fit");
    await page.evaluate(() => window.__sciStart("table"));
    await sleep(100);
    const phase = {};
    phase.mount = (await peek(page)).post;
    await page.evaluate(() => window.__sciMount());
    await sleep(700);
    phase.cols = (await peek(page)).post;
    await page.evaluate(() => window.__sciCols());
    await sleep(700);
    phase.step = (await peek(page)).post;
    await page.evaluate(() => window.__sciWidth(1088));
    await sleep(700);
    phase.slow = (await peek(page)).post;
    await page.evaluate(
        () =>
            new Promise((resolve) => {
                let w = 1088;
                const tick = () => {
                    w -= 4;
                    window.__sciWidth(w);
                    if (w > 880) requestAnimationFrame(tick);
                    else resolve();
                };
                requestAnimationFrame(tick);
            }),
    );
    await sleep(500);
    const { pre, post } = await page.evaluate(() => window.__sciStop());
    const slice = (list, a, b) => list.slice(a, b);
    const names = ["mount", "cols", "step", "slow"];
    const bounds = [phase.mount, phase.cols, phase.step, phase.slow, post.length];
    const phases = {};
    names.forEach((name, i) => {
        const p = slice(post, bounds[i], bounds[i + 1]);
        const q = slice(pre, bounds[i], bounds[i + 1]);
        const changes = [];
        for (let j = 1; j < p.length; j++) {
            if (p[j].heads !== p[j - 1].heads || Math.abs((p[j].lead ?? 0) - (p[j - 1].lead ?? 0)) > 2)
                changes.push({ ft: p[j].ft, from: p[j - 1], to: p[j] });
        }
        phases[name] = {
            frames: p.length,
            paintedOverflow: p.filter((s) => s.sw != null && s.sw > s.cw + 1).length,
            preOverflow: q.filter((s) => s.sw != null && s.sw > s.cw + 1).length,
            firstPainted: p.find((s) => s.heads > 0) ?? null,
            firstPre: q.find((s) => s.heads > 0) ?? null,
            headsPainted: [...new Set(p.map((s) => s.heads))],
            headsPre: [...new Set(q.map((s) => s.heads))],
            changes: changes.slice(0, 12),
            changeCount: changes.length,
        };
    });
    return { phases };
}

async function sheetCell(page) {
    await page.setViewportSize({ width: 390, height: 844 });
    await ready(page, "am=sci-sheet");
    await page.evaluate(() => window.__sciStart("sheet"));
    await sleep(100);
    await page.click("#opener");
    const settleMs = await waitSteady(page, ["sheetTop", "sheetH"], 1200, 8000);
    const read = () =>
        page.evaluate(() => {
            const vp = document.querySelector(".data-table-viewport");
            const list = document.querySelector(".data-table-card-list");
            const section = document.querySelector(".source-browser");
            const sheet = document.querySelector('[data-slot="sheet-content"]');
            const cards = [...document.querySelectorAll(".data-table-card")].map((c) => c.getBoundingClientRect());
            let overlaps = 0;
            const sorted = [...cards].sort((a, b) => a.top - b.top);
            for (let i = 1; i < sorted.length; i++) if (sorted[i].top < sorted[i - 1].bottom - 0.5) overlaps++;
            const r = (el) => {
                if (!el) return null;
                const b = el.getBoundingClientRect();
                return { top: +b.top.toFixed(1), h: +b.height.toFixed(1), w: +b.width.toFixed(1) };
            };
            return {
                viewportIsCards: !!vp?.classList.contains("data-table-cards"),
                viewport: r(vp),
                vpScroll: vp ? { top: vp.scrollTop, sh: vp.scrollHeight, ch: vp.clientHeight, sw: vp.scrollWidth, cw: vp.clientWidth } : null,
                list: r(list),
                section: r(section),
                sectionScroll: section ? { top: section.scrollTop, sh: section.scrollHeight, ch: section.clientHeight } : null,
                sheet: r(sheet),
                docSW: document.documentElement.scrollWidth,
                mounted: cards.length,
                overlaps,
                virtual: window.__sciVirtual(),
            };
        });
    const atRest = await read();
    const vp = atRest.viewport;
    if (vp) {
        await page.mouse.move(195, vp.top + Math.min(vp.h, 400) / 2);
        for (let i = 0; i < 8; i++) {
            await page.mouse.wheel(0, 500);
            await sleep(60);
        }
        await sleep(900);
    }
    const afterWheel = await read();
    const { pre, post } = await page.evaluate(() => window.__sciStop());
    const visible = post.filter((s) => s.sheetTop != null && s.sheetTop < 844 && s.sheetH > 0);
    const projections = visible.map((s) => (s.cards ? "cards" : s.heads > 0 ? `table:${s.heads}` : "none"));
    return {
        settleMs,
        atRest,
        afterWheel,
        firstVisible: visible[0] ?? null,
        projectionsWhileVisible: [...new Set(projections)],
        tableFramesVisible: visible.filter((s) => !s.cards && s.heads > 0).length,
        tableFramesPre: pre.filter((s) => s.sheetTop != null && s.sheetTop < 844 && !s.cards && s.heads > 0).length,
        maxMountedPainted: Math.max(0, ...post.map((s) => s.mounted ?? 0)),
        entrance: visible.slice(0, 12),
    };
}

const browserType = engine === "webkit" ? webkit : chromium;
const results = { engine, port, at: new Date().toISOString(), cells: {} };
const browser = await browserType.launch({ headless: true });
try {
    for (const cell of cells) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
        const errors = [];
        try {
            const page = await context.newPage();
            page.on("pageerror", (e) => errors.push(String(e)));
            page.on("console", (m) => {
                if (m.type() === "error" || m.type() === "warning") errors.push(`${m.type()}: ${m.text()}`.slice(0, 300));
            });
            let data;
            if (cell === "atlas-1440") data = await dialogCell(page, "am=sci-atlas");
            else if (cell === "atlas-hold-1440") data = await dialogCell(page, "am=sci-atlas&hold=1");
            else if (cell === "interrupt-1440") data = await dialogCell(page, "am=sci-interrupt", { interrupt: true });
            else if (cell === "fit-1440") data = await fitCell(page);
            else if (cell === "sheet-390") data = await sheetCell(page);
            results.cells[cell] = { ...data, errors };
            console.log(`${cell} done`);
        } catch (e) {
            results.cells[cell] = { error: String(e), errors };
            console.log(`${cell} ERROR ${e}`);
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
