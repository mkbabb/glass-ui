// probe.mjs <engine> <port> <out.json> <labels> [scenes]: the round-2 critic's cells. One browser
// for the run, a new context per cell, both closed in finally.
//   dock   atlas's figure dock (1440 x 900, a fresh page per cell, so every open is the dock's
//          first), by pad, handle and seat; light, dark, Reduce Motion; one and two tray seats,
//          the house density, the plate under 40rem.
//   sweep  an open, start-anchored dock with Table and Enlarge leading, in a host stepped 1 px at a
//          time across the width where its run stops fitting, down then up. Per step: the fit,
//          seat-1's left, the run's left, the dock's width.
//   film   the same dock, its host tweened 12 px narrower over 24 frames and back: the largest
//          one-frame step of seat-1 against the host's 0.5 px step.
//   chip   the same dock at the width where its run just fits; the last seat's text grows (a
//          readout), then shrinks back. Window error events (a ResizeObserver loop) and
//          seat-1's largest step, filmed.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, labelsArg, scenesArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const scenes = (scenesArg ?? "dock,sweep,film,chip").split(",");
const base = `http://127.0.0.1:${port}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const frames = (page, n) =>
    page.evaluate((k) => new Promise((r) => { let i = 0; const f = () => (++i >= k ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

const DOCK_CELLS = [];
const T1 = { name: "cockpit-tray1", q: "tray=1" };
const NARROW = { name: "cockpit-tray1-narrow", q: "tray=1&narrow=1" };
for (const v of [T1, { name: "cockpit-tray2", q: "tray=2" }, { name: "house-tray1", q: "tray=1&preset=none" }, NARROW])
    for (const path of ["pad", "handle"]) DOCK_CELLS.push({ v, path, mode: "light" });
DOCK_CELLS.push({ v: T1, path: "seat", mode: "light" });
DOCK_CELLS.push({ v: T1, path: "pad", mode: "dark" });
DOCK_CELLS.push({ v: T1, path: "pad", mode: "reduce" });
DOCK_CELLS.push({ v: NARROW, path: "pad", mode: "reduce" });

const FLIP = [
    { name: "cockpit", q: "" },
    { name: "house", q: "&preset=none" },
    { name: "cockpit-plain", q: "&plain=1" },
];

const ctxOpts = (mode, extra = {}) => ({
    deviceScaleFactor: 1,
    colorScheme: mode === "dark" ? "dark" : "light",
    reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
    ...extra,
});

async function ready(page) {
    await page.waitForFunction(() => window.__cReady === true || !!window.__cError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__cError ?? null);
    if (err) throw new Error(`page error: ${err}`);
}

function sumDock(rec) {
    const f = rec.frames.filter((x) => x.dock && x.table && x.enlarge);
    if (!f.length) return { error: "no frames" };
    const first = f[0];
    const last = f[f.length - 1];
    const dx = (k) => Math.max(...f.map((x) => Math.abs(x[k][0] - first[k][0])));
    let step = 0;
    for (let i = 1; i < f.length; i++) step = Math.max(step, Math.abs(f[i].enlarge[0] - f[i - 1].enlarge[0]));
    return {
        opened: f.some((x) => x.folded === false),
        enlargeMoved: +dx("enlarge").toFixed(2),
        tableMoved: +dx("table").toFixed(2),
        maxStep: +step.toFixed(2),
        width: [first.dock[2], last.dock[2]],
        widthMax: Math.max(...f.map((x) => x.dock[2])),
        fitsEnd: last.fits,
        errs: last.errs,
        frames: f.length,
    };
}

function maxStep(f, key, idx = 0) {
    let s = 0, at = null;
    for (let i = 1; i < f.length; i++) {
        if (!f[i][key] || !f[i - 1][key]) continue;
        const d = Math.abs(f[i][key][idx] - f[i - 1][key][idx]);
        if (d > s) { s = d; at = f[i].t; }
    }
    return { step: +s.toFixed(2), at };
}

const result = { engine, when: new Date().toISOString(), cells: [] };
const log = (cell) => { result.cells.push(cell); console.log(JSON.stringify(cell)); };
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    for (const label of labels) {
        if (scenes.includes("dock")) {
            for (const { v, path, mode } of DOCK_CELLS) {
                const ctx = await browser.newContext(ctxOpts(mode, { viewport: { width: 1440, height: 900 } }));
                try {
                    const page = await ctx.newPage();
                    await page.goto(`${base}/${label}/?c=1&s=dock&${v.q}`);
                    await ready(page);
                    await page.mouse.move(100, 100);
                    await sleep(300);
                    const at = await page.evaluate((p) => {
                        const r = (s) => document.querySelector(s).getBoundingClientRect();
                        const e = r('[data-c="enlarge"]');
                        const m = r('[data-c="more"]');
                        const d = r(".glass-dock");
                        const y = d.top + d.height / 2;
                        if (p === "pad") return { x: e.right + 2, y };
                        if (p === "handle") return { x: m.left + m.width / 2, y };
                        return { x: e.left + e.width / 2, y };
                    }, path);
                    await page.evaluate(() => window.__c.rec.start());
                    await page.mouse.move(at.x, at.y, { steps: 6 });
                    await sleep(1600);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    log({ label, scene: "dock", variant: v.name, path, mode, ...sumDock(rec) });
                } catch (e) {
                    log({ label, scene: "dock", variant: v.name, path, mode, error: String(e) });
                } finally {
                    await ctx.close();
                }
            }
        }
        if (scenes.includes("seamfit")) {
            // An open dock whose run fits, at the cockpit gap: the run's box reaches the ring
            // reserve past its slot, toward Enlarge. Points just inside Enlarge's end.
            for (const v of [{ name: "cockpit", q: "" }, { name: "cockpit-plain", q: "&plain=1" }, { name: "house", q: "&preset=none" }]) {
                for (const scale of [1, 2]) {
                    for (const dx of [0, 0.3, 0.5]) {
                        const ctx = await browser.newContext(ctxOpts("light", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale }));
                        try {
                            const page = await ctx.newPage();
                            await page.goto(`${base}/${label}/?c=1&s=flip&n=6&dx=${dx}${v.q}`);
                            await ready(page);
                            await page.mouse.move(700, 700);
                            await frames(page, 4);
                            const geo = await page.evaluate(() => {
                                const name = (el) => {
                                    if (!el) return null;
                                    const c = el.closest?.("[data-c]");
                                    if (c) return c.getAttribute("data-c");
                                    if (el.classList?.contains("dock-run")) return "run";
                                    return (el.className?.toString?.().split(" ")[0]) || el.tagName;
                                };
                                const e = document.querySelector('[data-c="enlarge"]').getBoundingClientRect();
                                const run = document.querySelector(".glass-dock .dock-layer--full").getBoundingClientRect();
                                const y = e.top + e.height / 2;
                                window.__hits = [];
                                for (const type of ["pointerover", "click"]) document.addEventListener(type, (ev) => window.__hits.push([type, name(ev.target)]), true);
                                return {
                                    fits: document.querySelector(".glass-dock").hasAttribute("data-run-fits"),
                                    enlargeR: e.right, runL: run.left, y,
                                    points: [0.05, 0.25, 0.5].map((d) => [d, name(document.elementFromPoint(e.right - d, y))]),
                                };
                            });
                            for (const d of [0.5, 0.25]) {
                                await page.mouse.move(geo.enlargeR - d, geo.y);
                                await page.mouse.down();
                                await page.mouse.up();
                                await frames(page, 2);
                            }
                            const hits = await page.evaluate(() => window.__hits.slice());
                            log({ label, scene: "seamfit", variant: v.name, scale, dx, ...geo, hits });
                        } catch (e) {
                            log({ label, scene: "seamfit", variant: v.name, scale, dx, error: String(e) });
                        } finally {
                            await ctx.close();
                        }
                    }
                }
            }
        }
        for (const v of FLIP) {
            const url = `${base}/${label}/?c=1&s=flip&n=6${v.q}`;
            // The dock's own width with the host wide: the run fits.
            const natural = async (page) => {
                await page.evaluate(() => window.__c.setCap(2000));
                await frames(page, 4);
                return page.evaluate(() => window.__c.frame().dock[2]);
            };
            if (scenes.includes("sweep")) {
                const ctx = await browser.newContext(ctxOpts("light", { viewport: { width: 1440, height: 900 } }));
                try {
                    const page = await ctx.newPage();
                    await page.goto(url);
                    await ready(page);
                    await page.mouse.move(700, 700);
                    const W = Math.ceil(await natural(page));
                    const steps = [];
                    const caps = [];
                    for (let c = W + 2; c >= W - 10; c--) caps.push(c);
                    for (let c = W - 9; c <= W + 6; c++) caps.push(c);
                    for (const c of caps) {
                        await page.evaluate((x) => window.__c.setCap(x), c);
                        await frames(page, 4);
                        const f = await page.evaluate(() => window.__c.frame());
                        steps.push({ cap: c, fits: f.fits, seat1: f.seat1?.[0], run: f.run?.[0], enlargeR: f.enlarge ? +(f.enlarge[0] + f.enlarge[2]).toFixed(2) : null, dock: f.dock?.[2], scroll: f.scroll, errs: f.errs });
                    }
                    const jumps = [];
                    for (let i = 1; i < steps.length; i++) {
                        const d = +(steps[i].seat1 - steps[i - 1].seat1).toFixed(2);
                        if (Math.abs(d) > 0.01 || steps[i].fits !== steps[i - 1].fits) jumps.push({ from: steps[i - 1].cap, to: steps[i].cap, fits: [steps[i - 1].fits, steps[i].fits], seat1Step: d });
                    }
                    log({ label, scene: "sweep", variant: v.name, natural: W, jumps, errs: steps.at(-1).errs, steps });
                } catch (e) {
                    log({ label, scene: "sweep", variant: v.name, error: String(e) });
                } finally {
                    await ctx.close();
                }
            }
            if (scenes.includes("film")) {
                for (const mode of ["light", "reduce"]) {
                    const ctx = await browser.newContext(ctxOpts(mode, { viewport: { width: 1440, height: 900 } }));
                    try {
                        const page = await ctx.newPage();
                        await page.goto(url);
                        await ready(page);
                        await page.mouse.move(700, 700);
                        const W = await natural(page);
                        await page.evaluate((x) => window.__c.setCap(x), W);
                        await frames(page, 4);
                        await page.evaluate(() => window.__c.rec.start());
                        // 24 frames down by 0.5 px each, 24 back up.
                        await page.evaluate((w) => new Promise((r) => {
                            let i = 0;
                            const f = () => {
                                i++;
                                window.__c.setCap(i <= 24 ? w - 0.5 * i : w - 12 + 0.5 * (i - 24));
                                if (i < 48) requestAnimationFrame(f); else r();
                            };
                            requestAnimationFrame(f);
                        }), W);
                        await frames(page, 6);
                        const rec = await page.evaluate(() => window.__c.rec.stop());
                        const f = rec.frames;
                        const flips = [];
                        for (let i = 1; i < f.length; i++) if (f[i].fits !== f[i - 1].fits) flips.push({ t: f[i].t, fits: f[i].fits, seat1: [f[i - 1].seat1?.[0], f[i].seat1?.[0]] });
                        log({ label, scene: "film", variant: v.name, mode, natural: W, seat1: maxStep(f, "seat1"), run: maxStep(f, "run"), enlarge: maxStep(f, "enlarge"), flips, errs: f.at(-1).errs, frames: f.length });
                    } catch (e) {
                        log({ label, scene: "film", variant: v.name, mode, error: String(e) });
                    } finally {
                        await ctx.close();
                    }
                }
            }
            if (scenes.includes("grow")) {
                // A seat's own width grows by a style write (no mutation record the measure
                // observes), so only the ResizeObserver sees it.
                const ctx = await browser.newContext(ctxOpts("light", { viewport: { width: 1440, height: 900 } }));
                try {
                    const page = await ctx.newPage();
                    await page.goto(url);
                    await ready(page);
                    await page.mouse.move(700, 700);
                    const W = await natural(page);
                    await page.evaluate((x) => window.__c.setCap(x), W);
                    await frames(page, 6);
                    const before = await page.evaluate(() => window.__c.frame());
                    await page.evaluate(() => window.__c.rec.start());
                    await page.evaluate(() => { document.querySelector('[data-c="seat-6"]').style.inlineSize = "64px"; });
                    await frames(page, 50);
                    const mid = await page.evaluate(() => window.__c.frame());
                    await page.evaluate(() => { document.querySelector('[data-c="seat-6"]').style.inlineSize = ""; });
                    await frames(page, 50);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    const after = await page.evaluate(() => window.__c.frame());
                    const errList = await page.evaluate(() => window.__errs.slice());
                    log({
                        label, scene: "grow", variant: v.name, natural: W,
                        fits: [before.fits, mid.fits, after.fits],
                        seat1: [before.seat1?.[0], mid.seat1?.[0], after.seat1?.[0]],
                        seat1Step: maxStep(rec.frames, "seat1"),
                        errs: errList,
                    });
                } catch (e) {
                    log({ label, scene: "grow", variant: v.name, error: String(e) });
                } finally {
                    await ctx.close();
                }
            }
            if (scenes.includes("chip")) {
                const ctx = await browser.newContext(ctxOpts("light", { viewport: { width: 1440, height: 900 } }));
                try {
                    const page = await ctx.newPage();
                    await page.goto(url);
                    await ready(page);
                    await page.mouse.move(700, 700);
                    const W = await natural(page);
                    await page.evaluate((x) => window.__c.setCap(x), W);
                    await frames(page, 6);
                    const before = await page.evaluate(() => window.__c.frame());
                    await page.evaluate(() => window.__c.rec.start());
                    await page.evaluate(() => window.__c.setChip("0:00:00"));
                    await frames(page, 20);
                    const mid = await page.evaluate(() => window.__c.frame());
                    await page.evaluate(() => window.__c.setChip("0:00"));
                    await frames(page, 20);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    const after = await page.evaluate(() => window.__c.frame());
                    const errList = await page.evaluate(() => window.__errs.slice());
                    log({
                        label, scene: "chip", variant: v.name, natural: W,
                        fits: [before.fits, mid.fits, after.fits],
                        seat1: [before.seat1?.[0], mid.seat1?.[0], after.seat1?.[0]],
                        dock: [before.dock?.[2], mid.dock?.[2], after.dock?.[2]],
                        seat1Step: maxStep(rec.frames, "seat1"),
                        errs: errList,
                    });
                } catch (e) {
                    log({ label, scene: "chip", variant: v.name, error: String(e) });
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser?.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
