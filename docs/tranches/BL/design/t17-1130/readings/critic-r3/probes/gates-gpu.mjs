// A copy of tools/depth/gates.mjs (the lane's) with one change: CRIT_GPU=1 launches Chromium on ANGLE Metal.
// gates.mjs <engine> <dist-demo dir> <out.json> <parts> [cells]
// W-B.19's browser gates on the built demo: the front page ("/") and the Depth story
// ("/compositions/depth"), whose scenes are the depth sheet's own markup. The pages are
// served from disk through page routing (an SPA: a miss gets index.html). One browser per
// run, a new context per cell, every context and the browser closed in a finally.
//
//   parts: comma list of cover, scroll, still, name, restraint, cost, leak
//   cells: comma list of WxH[:dark] (default 390x844,1440x900 light and dark)
//
// cover   G-COVER and G-READ. The figure is held at -T, 0 and +T (a whole-figure lag) with
//         the scene centred; four captures per run (figure hidden or shown, the run inked
//         or clear) give its ink, the share covered, the share on the figure and its
//         contrast over what is under it. Read under reduced motion, so the Blob holds its
//         rest shape between captures; the hold writes the travel by hand.
// scroll  G-RATE, G-ENDS and G-FLOW: 100 px wheel steps through the page's scroller.
// still   G-STILL: reduced motion against the same page with motion.
// name    G-NAME and G-SELECT.
// restraint  G-RESTRAINT's counts on the pages.
// cost    G-COST (Chromium: a 4x-throttled trace; WebKit: pacing and the animations).
// leak    a `data-depth` element outside a scene takes none of the sheet's rules.
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const [engine, root, out, partsArg, cellsArg] = process.argv.slice(2);
const parts = new Set(partsArg.split(","));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
const HOST = "http://demo.local";
const PAGES = [
    ["landing", "/"],
    ["story", "/compositions/depth"],
];
const parseCell = (s) => {
    const [wh, ...flags] = s.split(":");
    const [w, h] = wh.split("x").map(Number);
    return { w, h, dark: flags.includes("dark"), id: s.replace(/:/g, "-") };
};
const cells = (cellsArg ?? "390x844,390x844:dark,1440x900,1440x900:dark").split(",").map(parseCell);
const rec = { engine, root, at: new Date().toISOString(), parts: [...parts], cells: {} };
const r3 = (v) => (v == null || !Number.isFinite(v) ? null : +v.toFixed(3));

async function open(browser, path, cell, { reduced = false } = {}) {
    const theme = cell.dark ? "dark" : "light";
    const ctx = await browser.newContext({
        viewport: { width: cell.w, height: cell.h },
        deviceScaleFactor: 1,
        colorScheme: theme,
        reducedMotion: reduced ? "reduce" : "no-preference",
        hasTouch: cell.w < 600,
    });
    await ctx.route(HOST + "/**", (route) => {
        const url = new URL(route.request().url());
        let p = resolve(root, "." + decodeURIComponent(url.pathname));
        if (!existsSync(p) || statSync(p).isDirectory()) p = resolve(root, "index.html");
        route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
    });
    await ctx.addInitScript((theme) => localStorage.setItem("vueuse-color-scheme", theme), theme);
    await ctx.addInitScript(() => {
        // The scroller a scene scrolls in: its nearest ancestor that scrolls, or the document.
        window.__scroller = () => {
            let s = document.querySelector(".depth")?.parentElement;
            while (s && s !== document.body && !/(auto|scroll)/.test(getComputedStyle(s).overflowY)) s = s.parentElement;
            return s && s !== document.body ? s : document.scrollingElement;
        };
        window.__raf2 = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await page.goto(HOST + path, { waitUntil: "load" });
    await page.waitForFunction(() => document.querySelectorAll(".depth [data-depth]").length > 0, null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1800);
    return { ctx, page, errors };
}

// ── G-COVER, G-READ ────────────────────────────────────────────────────────────
const decode = (buf) => PNG.sync.read(buf);
const lum = (r, g, b) => {
    const f = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => { const [x, y] = a > b ? [a, b] : [b, a]; return (x + 0.05) / (y + 0.05); };
const diff = (p, q, i) => Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]);
const parseRgb = (s) => (s.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);

// A figure hidden + run inked, B figure hidden + run clear, C figure shown + run inked,
// D figure shown + run clear. Ink = |A-B|. Covered = ink where the run no longer shows
// (|C-D| under 35 % of |A-B|). On the figure = ink under which the figure paints (|D-B|).
// Contrast: the run's colour against D (what is under it) at each uncovered ink pixel that
// paints the run's colour (a `behind` run over the figure is covered, so it is skipped).
function inkRead(A, B, C, D, rgb, rect, clip, depth) {
    const W = A.width;
    const x0 = Math.max(0, Math.floor(rect.x - clip.x)), x1 = Math.min(W, Math.ceil(rect.x + rect.width - clip.x));
    const y0 = Math.max(0, Math.floor(rect.y - clip.y)), y1 = Math.min(A.height, Math.ceil(rect.y + rect.height - clip.y));
    const rl = lum(...rgb);
    let ink = 0, covered = 0, onFigure = 0, cMin = Infinity, low = 0, read = 0;
    const ratios = [];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const i = (y * W + x) * 4;
        const dAB = diff(A.data, B.data, i);
        if (dAB < 60) continue;
        ink++;
        const figHere = diff(D.data, B.data, i) >= 10;
        if (figHere) onFigure++;
        if (diff(C.data, D.data, i) < 0.35 * dAB) { covered++; continue; }
        if (depth === "behind" && figHere) continue;
        const dc = Math.abs(C.data[i] - rgb[0]) + Math.abs(C.data[i + 1] - rgb[1]) + Math.abs(C.data[i + 2] - rgb[2]);
        if (dc > 45) continue;
        const r = contrast(rl, lum(D.data[i], D.data[i + 1], D.data[i + 2]));
        read++;
        ratios.push(r);
        if (r < 4.5) { low++; if (LOWS) LOWS.push({ x: x + clip.x, y: y + clip.y, C: [C.data[i], C.data[i + 1], C.data[i + 2]], D: [D.data[i], D.data[i + 1], D.data[i + 2]], B: [B.data[i], B.data[i + 1], B.data[i + 2]], r: +r.toFixed(2) }); }
        if (r < cMin) cMin = r;
    }
    ratios.sort((a, b) => a - b);
    const p05 = ratios.length ? +ratios[Math.floor(ratios.length * 0.05)].toFixed(2) : null;
    return { ink, cover: ink ? r3(covered / ink) : 0, onFigure: ink ? r3(onFigure / ink) : 0, cMin: Number.isFinite(cMin) ? +cMin.toFixed(2) : null, c05: p05, lowShare: read ? r3(low / read) : 0 };
}

// LOWDUMP=<dir>: each point under 4.5:1 is kept with its colours in C, D and B, and the C
// and D captures of a run that has one are written to <dir> (a debug aid; off by default).
let LOWS = null;
const LOWDUMP = process.env.LOWDUMP ?? "";

const READ = (si) => {
    const s = document.querySelectorAll(".depth")[si];
    const el = (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; };
    const runs = [...s.querySelectorAll('[data-depth="behind"],[data-depth="front"]')].map((r, ri) => {
        const cs = getComputedStyle(r);
        const letters = [], words = [];
        const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) {
            const n = w.currentNode;
            let start = -1;
            for (let k = 0; k <= n.length; k++) {
                const ch = n.data[k];
                const isInk = ch !== undefined && /\S/.test(ch);
                if (isInk && parseFloat(cs.fontSize) >= 40) {
                    const g = document.createRange(); g.setStart(n, k); g.setEnd(n, k + 1);
                    letters.push({ ch, rect: el(g) });
                }
                if (isInk && start < 0) start = k;
                if (!isInk && start >= 0) {
                    const g = document.createRange(); g.setStart(n, start); g.setEnd(n, k);
                    words.push({ word: n.data.slice(start, k), rect: el(g) });
                    start = -1;
                }
            }
        }
        // a line per client rect of the run's text
        const lines = [];
        const g = document.createRange(); g.selectNodeContents(r);
        for (const q of g.getClientRects()) if (q.width > 1 && q.height > 1) lines.push({ x: q.x, y: q.y, width: q.width, height: q.height });
        // a plate that holds the run (an ancestor or the run itself with a background)
        // the plate a front run stands on: the nearest box in the scene with a ground of its own
        let plate = null;
        for (let p = r; p && p !== s; p = p.parentElement) {
            const bg = getComputedStyle(p).backgroundColor;
            if (bg && bg !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(bg)) { plate = el(p); break; }
        }
        return { ri, depth: r.dataset.depth, text: r.textContent.trim().replace(/\s+/g, " "), rect: el(r), fontSize: parseFloat(cs.fontSize), color: cs.color, letters, words, lines, plate };
    });
    const fig = s.querySelector('[data-depth="figure"]');
    const lag = s.querySelector("[data-depth-lag]");
    const probe = document.createElement("i");
    probe.style.cssText = "position:absolute;visibility:hidden;inline-size:0;block-size:var(--depth-travel)";
    s.append(probe);
    const T = probe.getBoundingClientRect().height;
    probe.remove();
    return {
        si, scene: s.dataset.depthScene ?? "", rect: el(s), runs, fig: fig ? el(fig) : null, T,
        lag: lag ? { within: lag.dataset.depthLag === "within" } : null,
    };
};

const PROBE_CSS = `
.__hidefig [data-depth="figure"] { visibility: hidden !important; }
.__clearme, .__clearme * { color: transparent !important; -webkit-text-fill-color: transparent !important; }
`;
const shot = async (page, clip) => decode(await page.screenshot({ clip, scale: "css", animations: "allow", caret: "hide" }));

async function readScene(page, si, cell) {
    await page.evaluate((si) => {
        const s = document.querySelectorAll(".depth")[si];
        const sc = window.__scroller();
        const r = s.getBoundingClientRect();
        const top = sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top;
        sc.scrollTop = Math.max(0, sc.scrollTop + r.top - top + r.height / 2 - sc.clientHeight / 2);
    }, si);
    await page.evaluate(() => window.__raf2());
    const base = await page.evaluate(READ, si);
    const whole = base.lag && !base.lag.within;
    const offsets = whole ? [-base.T, 0, base.T] : [0];
    const res = { si, scene: base.scene, T: r3(base.T), sceneHeight: r3(base.rect.height), offsets: [] };
    for (const off of offsets) {
        await page.evaluate(([si, off, whole]) => {
            const lag = document.querySelectorAll(".depth")[si].querySelector("[data-depth-lag]");
            if (lag && whole) { lag.style.animation = "none"; lag.style.translate = `0 ${off}px`; }
        }, [si, off, whole]);
        await page.evaluate(() => window.__raf2());
        const sc = await page.evaluate(READ, si);
        const rs = [...sc.runs.map((r) => r.rect), sc.fig].filter(Boolean);
        const x0 = Math.max(0, Math.min(...rs.map((r) => r.x))), y0 = Math.max(0, Math.min(...rs.map((r) => r.y)));
        const x1 = Math.min(cell.w, Math.max(...rs.map((r) => r.x + r.width))), y1 = Math.min(cell.h, Math.max(...rs.map((r) => r.y + r.height)));
        const clip = { x: Math.floor(x0), y: Math.floor(y0), width: Math.max(1, Math.floor(x1 - x0)), height: Math.max(1, Math.floor(y1 - y0)) };
        const set = (hideFig, clearRi) => page.evaluate(([si, h, c]) => {
            const s = document.querySelectorAll(".depth")[si];
            s.classList.toggle("__hidefig", h);
            s.querySelectorAll('[data-depth="behind"],[data-depth="front"]').forEach((r, i) => r.classList.toggle("__clearme", i === c));
        }, [si, hideFig, clearRi]);
        const grab = async (h, c) => { await set(h, c); await page.evaluate(() => window.__raf2()); return shot(page, clip); };
        const A = await grab(true, -1), C = await grab(false, -1);
        const runs = [];
        for (const run of sc.runs) {
            const B = await grab(true, run.ri), D = await grab(false, run.ri);
            const rgb = parseRgb(run.color);
            LOWS = LOWDUMP ? [] : null;
            const whole_ = inkRead(A, B, C, D, rgb, run.rect, clip, run.depth);
            const lows = LOWS;
            LOWS = null;
            if (lows?.length) {
                const tag = `${cell.id}-s${si}-r${run.ri}-o${Math.round(off)}`;
                writeFileSync(`${LOWDUMP}/${tag}-C.png`, PNG.sync.write(C));
                writeFileSync(`${LOWDUMP}/${tag}-D.png`, PNG.sync.write(D));
                writeFileSync(`${LOWDUMP}/${tag}-low.json`, JSON.stringify({ clip, rect: run.rect, color: run.color, lows: lows.slice(0, 200) }, null, 1));
            }
            const perLine = run.lines.map((l) => inkRead(A, B, C, D, rgb, l, clip, run.depth).cover);
            const perWord = run.words.map((w) => ({ w: w.word, ...inkRead(A, B, C, D, rgb, w.rect, clip, run.depth) }));
            const perLetter = run.letters.map((l) => ({ ch: l.ch, ...inkRead(A, B, C, D, rgb, l.rect, clip, run.depth) }));
            const maxOf = (a) => (a.length ? Math.max(...a) : 0);
            runs.push({
                depth: run.depth, text: run.text, fontSize: run.fontSize,
                ink: whole_.ink, cover: whole_.cover, onFigure: whole_.onFigure, cMin: whole_.cMin, c05: whole_.c05, lowShare: whole_.lowShare,
                plateOverlapsFigure: run.plate && sc.fig ? Math.min(run.plate.x + run.plate.width, sc.fig.x + sc.fig.width) > Math.max(run.plate.x, sc.fig.x) && Math.min(run.plate.y + run.plate.height, sc.fig.y + sc.fig.height) > Math.max(run.plate.y, sc.fig.y) : null,
                lineMax: r3(maxOf(perLine)), wordMax: r3(maxOf(perWord.map((w) => w.cover))), letterMax: r3(maxOf(perLetter.map((l) => l.cover))),
                worstLetter: perLetter.reduce((m, l) => (l.cover > (m?.cover ?? -1) ? l : m), null)?.ch ?? null,
            });
        }
        // The figure is a body: it paints at every point of a grid over the middle quarter of its box.
        let body = null;
        if (sc.fig) {
            const f = sc.fig;
            const mx = f.x + f.width / 4, my = f.y + f.height / 4, mw = f.width / 2, mh = f.height / 2;
            let n = 0, painted = 0;
            for (let a = 0; a <= 8; a++) for (let b = 0; b <= 8; b++) {
                const x = Math.round(mx + (mw * a) / 8 - clip.x), y = Math.round(my + (mh * b) / 8 - clip.y);
                if (x < 0 || y < 0 || x >= A.width || y >= A.height) continue;
                n++;
                // A: figure hidden, every run inked; C: figure shown. Where the figure paints, C differs from A
                // or a run covers it (the run's ink is on top, not the figure's absence).
                const i = (y * A.width + x) * 4;
                const B0 = diff(A.data, C.data, i) >= 10;
                if (B0) painted++;
            }
            body = { points: n, painted, share: n ? r3(painted / n) : null };
        }
        await set(false, -1);
        res.offsets.push({ offset: r3(off), runs, body });
    }
    await page.evaluate((si) => {
        const lag = document.querySelectorAll(".depth")[si].querySelector("[data-depth-lag]");
        if (lag) { lag.style.animation = ""; lag.style.translate = ""; }
    }, si);
    return res;
}

async function cover(browser, cell) {
    const outp = {};
    for (const [key, path] of PAGES) {
        const { ctx, page, errors } = await open(browser, path, cell, { reduced: true });
        try {
            await page.addStyleTag({ content: PROBE_CSS });
            const n = await page.evaluate(() => document.querySelectorAll(".depth").length);
            const scenes = [];
            for (let si = 0; si < n; si++) scenes.push(await readScene(page, si, cell));
            outp[key] = { scenes, errors };
        } finally {
            await ctx.close();
        }
    }
    return outp;
}

// ── G-RATE, G-ENDS, G-FLOW ─────────────────────────────────────────────────────
async function scroll(browser, cell) {
    const outp = {};
    for (const [key, path] of PAGES) {
        const { ctx, page, errors } = await open(browser, path, cell);
        try {
            const supports = await page.evaluate(() => {
                // the garbage probe: an engine that accepts any value claims nothing
                return CSS.supports("animation-timeline", "view()") && !CSS.supports("animation-timeline", "garbage-xyz()");
            });
            await page.mouse.move(cell.w / 2, cell.h / 2);
            const read = () => page.evaluate(() => {
                const sc = window.__scroller();
                const d = document.documentElement;
                const top0 = sc === document.scrollingElement ? 0 : sc.getBoundingClientRect().top;
                const scenes = [...document.querySelectorAll(".depth")].map((s) => {
                    const b = s.getBoundingClientRect();
                    const r = { top: b.top - top0, bottom: b.bottom - top0, height: b.height };
                    const lag = s.querySelector("[data-depth-lag]");
                    const fig = s.querySelector('[data-depth="figure"]');
                    const lr = lag?.getBoundingClientRect();
                    const fr = fig?.getBoundingClientRect();
                    const tr = lag ? getComputedStyle(lag).translate : "none";
                    const ty = tr === "none" ? 0 : parseFloat(tr.split(/\s+/)[1] ?? "0");
                    const probe = document.createElement("i");
                    probe.style.cssText = "position:absolute;visibility:hidden;inline-size:0;block-size:var(--depth-travel)";
                    s.append(probe);
                    const T = probe.getBoundingClientRect().height;
                    probe.remove();
                    return {
                        scene: s.dataset.depthScene, top: r.top, bottom: r.bottom, h: r.height, T,
                        runs: [...s.querySelectorAll('[data-depth="behind"],[data-depth="front"]')].map((x) => x.getBoundingClientRect().top),
                        lag: lag ? { within: lag.dataset.depthLag === "within", top: lr.top, bottom: lr.bottom, ty } : null,
                        fig: fr ? { top: fr.top, bottom: fr.bottom } : null,
                    };
                });
                return { y: sc.scrollTop, S: sc.clientHeight, max: sc.scrollHeight - sc.clientHeight, scrollHeight: sc.scrollHeight, docSW: d.scrollWidth, docCW: d.clientWidth, scSW: sc.scrollWidth, scCW: sc.clientWidth, scenes };
            });
            const steps = [await read()];
            for (let k = 0; k < 400; k++) {
                const prev = steps[steps.length - 1];
                if (prev.y >= prev.max - 0.5) break;
                // stop once every scene has left above the viewport
                if (prev.scenes.every((s) => s.bottom < -150)) break;
                await page.mouse.wheel(0, 100);
                for (let t = 0; t < 30; t++) {
                    const y = await page.evaluate(() => window.__scroller().scrollTop);
                    if (Math.abs(y - Math.min(prev.max, prev.y + 100)) < 1) break;
                    await page.waitForTimeout(16);
                }
                await page.evaluate(() => window.__raf2());
                steps.push(await read());
            }
            // per scene: text and scene rates, the lag's rate against the formula, its continuity,
            // its ends, the room, and flow
            const S = steps[0].S;
            const scenes = steps[0].scenes.map((s0, si) => {
                const textRates = [], sceneRates = [], lagRates = [], jumps = [];
                let maxOutside = 0, atBelow = null, atAbove = null;
                const at0 = s0.lag ? s0.lag.ty : null;
                for (let k = 1; k < steps.length; k++) {
                    const a = steps[k - 1], b = steps[k];
                    const dy = b.y - a.y;
                    if (dy < 1) continue;
                    const sa = a.scenes[si], sb = b.scenes[si];
                    const vis = (s) => s.bottom > 0 && s.top < S;
                    if (sb.lag && sb.bottom <= 0) atAbove = sb.lag.ty;
                    if (sb.lag && sb.top >= S) atBelow = sb.lag.ty;
                    if (!(vis(sa) && vis(sb))) continue;
                    sceneRates.push((100 * (sa.top - sb.top)) / dy);
                    sb.runs.forEach((t, i) => textRates.push((100 * (sa.runs[i] - t)) / dy));
                    if (sb.lag) {
                        const moved = sb.lag.within ? (sa.lag.top - sb.lag.top) : (sa.lag.top - sb.lag.top);
                        lagRates.push((100 * moved) / dy);
                        jumps.push(Math.abs(sb.lag.ty - sa.lag.ty) - (dy * (2 * sb.T)) / (S + sb.h));
                        if (!sb.lag.within && sb.fig) maxOutside = Math.max(maxOutside, sb.top - sb.fig.top, sb.fig.bottom - sb.bottom);
                    }
                }
                const mm = (a) => (a.length ? [r3(Math.min(...a)), r3(Math.max(...a))] : null);
                const expected = s0.lag ? 100 * (1 - (2 * s0.T) / (S + s0.h)) : null;
                // the offset the view timeline gives at the first step, from where the scene sits
                const startExpected = s0.lag ? s0.T * ((2 * (S - s0.top)) / (S + s0.h) - 1) : null;
                return {
                    scene: s0.scene, T: r3(s0.T), H: r3(s0.h), S, lag: s0.lag ? (s0.lag.within ? "within" : "whole") : null,
                    textRate: mm(textRates), sceneRate: mm(sceneRates), lagRate: mm(lagRates), lagExpected: r3(expected),
                    maxJumpOverRate: jumps.length ? r3(Math.max(...jumps)) : null,
                    offsetAtStart: r3(at0), offsetAtStartExpected: r3(startExpected), topAtStart: r3(s0.top),
                    offsetWhollyBelow: r3(atBelow), offsetWhollyAbove: r3(atAbove),
                    figureOutsideScenePx: s0.lag && s0.lag.within === false ? r3(Math.max(0, maxOutside)) : null,
                };
            });
            outp[key] = {
                supportsViewTimeline: supports,
                steps: steps.length,
                flow: {
                    docWider: steps.filter((s) => s.docSW > s.docCW).length,
                    scrollerWider: steps.filter((s) => s.scSW > s.scCW).length,
                    scrollHeights: [...new Set(steps.map((s) => s.scrollHeight))],
                },
                scenes, errors,
            };
        } finally {
            await ctx.close();
        }
    }
    return outp;
}

// ── G-STILL ────────────────────────────────────────────────────────────────────
async function still(browser, cell) {
    const outp = {};
    const geo = () => [...document.querySelectorAll(".depth")].map((s) => {
        const lag = s.querySelector("[data-depth-lag]");
        const win = lag?.dataset.depthLag === "within" ? lag.parentElement.getBoundingClientRect() : null;
        const lr = lag?.getBoundingClientRect();
        return {
            scene: s.dataset.depthScene, h: +s.getBoundingClientRect().height.toFixed(2),
            anims: document.getAnimations().filter((a) => s.contains(a.effect?.target)).map((a) => a.animationName ?? a.constructor.name),
            translate: lag ? getComputedStyle(lag).translate : null,
            picture: win ? { win: [+win.width.toFixed(1), +win.height.toFixed(1)], pic: [+lr.width.toFixed(1), +lr.height.toFixed(1)] } : null,
        };
    });
    for (const [key, path] of [...PAGES, ["story-still", "/compositions/depth?travel=still"]]) {
        const row = {};
        for (const reduced of [false, true]) {
            const { ctx, page } = await open(browser, path, cell, { reduced });
            try {
                row[reduced ? "reduced" : "motion"] = await page.evaluate(geo);
            } finally {
                await ctx.close();
            }
        }
        outp[key] = row;
    }
    return outp;
}

// ── G-NAME, G-SELECT ───────────────────────────────────────────────────────────
async function name(browser, cell) {
    const outp = {};
    for (const [key, path] of PAGES) {
        const { ctx, page } = await open(browser, path, cell);
        try {
            const n = await page.evaluate(() => document.querySelectorAll(".depth").length);
            const scenes = [];
            for (let si = 0; si < n; si++) {
                const loc = page.locator(".depth").nth(si);
                await loc.scrollIntoViewIfNeeded();
                await page.evaluate(() => window.__raf2());
                const aria = await loc.ariaSnapshot();
                const facts = await page.evaluate((si) => {
                    const s = document.querySelectorAll(".depth")[si];
                    const texts = [...s.querySelectorAll("*")].filter((e) => e.children.length === 0 && e.textContent.trim()).map((e) => e.textContent.trim());
                    const dup = texts.filter((t, i) => texts.indexOf(t) !== i);
                    const hidden = [...s.querySelectorAll('[aria-hidden="true"]')].filter((e) => e.textContent.trim()).map((e) => e.textContent.trim());
                    const live = [...s.querySelectorAll("[aria-live],output,[role=status],[role=log],[role=timer],[role=marquee]")].length;
                    const sel = getSelection();
                    sel.removeAllRanges();
                    sel.selectAllChildren(s);
                    const all = sel.toString().replace(/\s+/g, " ").trim();
                    sel.removeAllRanges();
                    return { dupStrings: dup, ariaHiddenText: hidden, liveRegions: live, selectAll: all };
                }, si);
                // a drag from the split heading's first character to its last
                const drag = await page.evaluate((si) => {
                    const s = document.querySelectorAll(".depth")[si];
                    const h = s.querySelector("h1, h2");
                    if (!h || h.querySelectorAll("[data-depth]").length < 2) return null;
                    const r = document.createRange();
                    const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
                    const nodes = [];
                    while (w.nextNode()) if (w.currentNode.data.trim()) nodes.push(w.currentNode);
                    const f = nodes[0], l = nodes[nodes.length - 1];
                    r.setStart(f, 0); r.setEnd(f, 1);
                    const a = r.getBoundingClientRect();
                    r.setStart(l, l.length - 1); r.setEnd(l, l.length);
                    const b = r.getBoundingClientRect();
                    return { x0: a.left + 1, y0: a.top + a.height / 2, x1: b.right - 1, y1: b.top + b.height / 2 };
                }, si);
                let dragText = null;
                if (drag) {
                    await page.mouse.move(drag.x0, drag.y0);
                    await page.mouse.down();
                    await page.mouse.move((drag.x0 + drag.x1) / 2, (drag.y0 + drag.y1) / 2, { steps: 4 });
                    await page.mouse.move(drag.x1, drag.y1, { steps: 4 });
                    await page.mouse.up();
                    dragText = await page.evaluate(() => getSelection().toString());
                    await page.evaluate(() => getSelection().removeAllRanges());
                }
                // a triple click on a `behind` run
                const behind = await page.evaluate((si) => {
                    const b = document.querySelectorAll(".depth")[si].querySelector('[data-depth="behind"]');
                    if (!b) return null;
                    const r = document.createRange();
                    const t = [...b.childNodes].find((n) => n.nodeType === 3 && n.data.trim()) ?? b.firstChild;
                    r.setStart(t, 0); r.setEnd(t, 1);
                    const q = r.getBoundingClientRect();
                    return { x: q.left + q.width / 2, y: q.top + q.height / 2, text: b.textContent.trim() };
                }, si);
                let triple = null;
                if (behind) {
                    await page.mouse.click(behind.x, behind.y, { clickCount: 3 });
                    triple = { run: behind.text, selected: await page.evaluate(() => getSelection().toString().trim()) };
                    await page.evaluate(() => getSelection().removeAllRanges());
                }
                scenes.push({ aria, ...facts, drag: dragText, triple });
            }
            outp[key] = scenes;
        } finally {
            await ctx.close();
        }
    }
    return outp;
}

// ── G-RESTRAINT ────────────────────────────────────────────────────────────────
async function restraint(browser, cell) {
    const outp = {};
    for (const [key, path] of PAGES) {
        const { ctx, page } = await open(browser, path, cell);
        try {
            const facts = await page.evaluate(() => {
                const scenes = [...document.querySelectorAll(".depth")];
                const per = scenes.map((s) => {
                    const lags = [...s.querySelectorAll("[data-depth-lag]")];
                    const shadow = (e) => { const cs = getComputedStyle(e); return { box: cs.boxShadow, filter: cs.filter }; };
                    const fig = s.querySelector('[data-depth="figure"]');
                    const runs = [...s.querySelectorAll('[data-depth="behind"],[data-depth="front"]')];
                    const press = fig ? [...fig.querySelectorAll("button,a,[onclick],[tabindex]")].filter((b) => {
                        const r = b.getBoundingClientRect();
                        return runs.some((x) => { const q = x.getBoundingClientRect(); return Math.min(r.right, q.right) > Math.max(r.left, q.left) && Math.min(r.bottom, q.bottom) > Math.max(r.top, q.top); });
                    }).length : 0;
                    let nodes = 0;
                    const walk = (e) => { nodes++; for (const c of e.children) if (c.tagName !== "CANVAS" || true) walk(c); };
                    walk(s);
                    return {
                        scene: s.dataset.depthScene ?? null,
                        lags: lags.length,
                        lagIsTextOrHoldsText: lags.filter((l) => l.matches("[data-depth=behind],[data-depth=front]") || l.querySelector("[data-depth=behind],[data-depth=front]")).length,
                        lagInStage: s.dataset.depthScene === "stage" ? lags.length : 0,
                        insideForbidden: s.closest("p,ul,ol,dl,table,nav,button,input,select,textarea,dialog,[popover],[role=dialog]") ? s.closest("p,ul,ol,dl,table,nav,button,input,select,textarea,dialog,[popover],[role=dialog]").tagName : null,
                        figureShadow: fig ? shadow(fig) : null,
                        pressInFigureUnderRuns: press,
                        nodes,
                        depthLag: getComputedStyle(s).getPropertyValue("--depth-lag").trim(),
                    };
                });
                // scenes with a moving layer and title or stage scenes in one viewport, through the scroll
                return { per };
            });
            const sc = await page.evaluate(() => { const s = window.__scroller(); return { max: s.scrollHeight - s.clientHeight }; });
            let worstMoving = 0, worstTitleStage = 0;
            for (let y = 0; y <= sc.max; y += 100) {
                const v = await page.evaluate((y) => {
                    const s = window.__scroller(); s.scrollTop = y;
                    const S = s.clientHeight;
                    const inView = [...document.querySelectorAll(".depth")].filter((d) => { const r = d.getBoundingClientRect(); return r.bottom > 0 && r.top < S; });
                    return { moving: inView.filter((d) => d.querySelector("[data-depth-lag]")).length, titleStage: inView.filter((d) => /title|stage/.test(d.dataset.depthScene ?? "")).length };
                }, y);
                worstMoving = Math.max(worstMoving, v.moving);
                worstTitleStage = Math.max(worstTitleStage, v.titleStage);
            }
            outp[key] = { ...facts, mostMovingScenesInView: worstMoving, mostTitleOrStageScenesInView: worstTitleStage };
        } finally {
            await ctx.close();
        }
    }
    return outp;
}

// ── G-COST ─────────────────────────────────────────────────────────────────────
async function cost(browser, cell) {
    const outp = {};
    for (const [key, path] of PAGES) {
        for (const [round, variant] of ["built", "no-lag", "built", "no-lag", "built", "no-lag", "bite-lag-as-top"].entries()) {
            const { ctx, page } = await open(browser, path, cell);
            const res = {};
            try {
                if (variant === "no-lag") await page.addStyleTag({ content: ".depth [data-depth-lag]{animation:none !important}" });
                if (variant === "bite-lag-as-top") await page.addStyleTag({ content: "@keyframes depth-lag-top{from{top:calc(-1 * var(--depth-travel))}to{top:var(--depth-travel)}} .depth [data-depth-lag]{animation-name:depth-lag-top !important}" });
                await page.evaluate(() => {
                    window.__styleWrites = 0;
                    new MutationObserver((ms) => { for (const m of ms) if (m.target.closest?.(".depth")) window.__styleWrites++; })
                        .observe(document.body, { subtree: true, attributes: true, attributeFilter: ["style"] });
                });
                res.animations = await page.evaluate(() => [...document.querySelectorAll(".depth")].map((s) =>
                    document.getAnimations().filter((a) => s.contains(a.effect?.target)).map((a) => ({
                        name: a.animationName, target: a.effect.target.tagName,
                        props: [...new Set((a.effect.getKeyframes() ?? []).flatMap((k) => Object.keys(k).filter((p) => !["offset", "easing", "composite", "computedOffset"].includes(p))))],
                        timeline: a.timeline?.constructor?.name,
                    }))));
                const max = await page.evaluate(() => { const s = window.__scroller(); return s.scrollHeight - s.clientHeight; });
                const end = Math.min(max, await page.evaluate(() => {
                    // through the last scene's exit
                    const s = window.__scroller(); const last = [...document.querySelectorAll(".depth")].pop();
                    const top = s === document.scrollingElement ? 0 : s.getBoundingClientRect().top;
                    return s.scrollTop + last.getBoundingClientRect().bottom - top + 200;
                }));
                await page.mouse.move(cell.w / 2, cell.h / 2);
                if (engine === "chromium") {
                    const cdp = await ctx.newCDPSession(page);
                    await cdp.send("DOM.enable");
                    await cdp.send("DOM.getDocument", { depth: -1 });
                    const listeners = {};
                    for (const [k, expr] of [["window", "window"], ["document", "document"], ["scroller", "window.__scroller()"]]) {
                        const { result } = await cdp.send("Runtime.evaluate", { expression: expr });
                        const l = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId });
                        listeners[k] = l.listeners.map((x) => x.type).filter((t) => /scroll|wheel|pointer|resize|touch|mouse/.test(t)).sort();
                    }
                    const { result: sl } = await cdp.send("Runtime.evaluate", { expression: "document.querySelectorAll('.depth')" });
                    const props = await cdp.send("Runtime.getProperties", { objectId: sl.objectId, ownProperties: true });
                    const sceneTypes = [];
                    for (const p of props.result.filter((p) => /^\d+$/.test(p.name))) {
                        const l = await cdp.send("DOMDebugger.getEventListeners", { objectId: p.value.objectId, depth: -1 });
                        sceneTypes.push(...l.listeners.map((x) => x.type));
                    }
                    listeners.scenes = sceneTypes.sort();
                    res.listeners = listeners;
                    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
                    const events = [];
                    cdp.on("Tracing.dataCollected", (e) => events.push(...e.value));
                    const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
                    await cdp.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline", transferMode: "ReportEvents" });
                    let y = 0, steps = 0;
                    while (y < end) {
                        await page.mouse.wheel(0, 100);
                        y = Math.min(max, y + 100);
                        for (let k = 0; k < 20; k++) { const sy = await page.evaluate(() => window.__scroller().scrollTop); if (Math.abs(sy - y) < 1) break; await page.evaluate(() => window.__raf2()); }
                        await page.evaluate(() => window.__raf2());
                        steps++;
                        if (y >= max) break;
                    }
                    await cdp.send("Tracing.end");
                    await done;
                    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
                    const main = events.find((e) => e.name === "thread_name" && e.args?.name === "CrRendererMain");
                    const onMain = (e) => main && e.pid === main.pid && e.tid === main.tid;
                    const count = (n) => events.filter((e) => e.name === n && onMain(e) && e.ph !== "E");
                    const describe = async (backendNodeId) => {
                        try {
                            const { node } = await cdp.send("DOM.describeNode", { backendNodeId });
                            const attrs = node.attributes ?? [];
                            const cls = attrs.reduce((a, v, i, arr) => (arr[i - 1] === "class" ? v : a), "");
                            const dd = attrs.reduce((a, v, i, arr) => (arr[i - 1] === "data-depth" ? v : a), "");
                            return `${node.nodeName}${cls ? "." + cls.split(" ")[0] : ""}${dd ? `[${dd}]` : ""}`;
                        } catch { return "?"; }
                    };
                    const layouts = count("Layout"), recalcs = count("UpdateLayoutTree"), paints = count("Paint");
                    const tasks = events.filter((e) => e.name === "RunTask" && onMain(e) && e.dur);
                    const layoutRoots = {};
                    for (const l of layouts) for (const r of l.args?.endData?.layoutRoots ?? []) { const k = await describe(r.nodeId); layoutRoots[k] = (layoutRoots[k] ?? 0) + 1; }
                    const paintNodes = {};
                    for (const p of paints) { const id = p.args?.data?.nodeId; const k = id ? await describe(id) : "layer"; paintNodes[k] = (paintNodes[k] ?? 0) + 1; }
                    res.trace = {
                        steps, layouts: layouts.length, layoutRoots, recalcs: recalcs.length,
                        recalcElementsMax: Math.max(0, ...recalcs.map((e) => e.args?.elementCount ?? e.args?.data?.elementCount ?? 0)),
                        paints: paints.length, paintNodes,
                        mainMsPerStep: +(tasks.reduce((a, e) => a + e.dur, 0) / 1000 / Math.max(1, steps)).toFixed(3),
                    };
                    await cdp.detach();
                }
                res.styleWrites = await page.evaluate(() => window.__styleWrites);
                // pacing: a continuous wheel scroll from the top, 100 px every 16 ms
                await page.evaluate(() => { window.__scroller().scrollTop = 0; });
                await page.evaluate(() => window.__raf2());
                await page.evaluate(() => { window.__fr = []; let last = performance.now(); const tick = (t) => { window.__fr.push(t - last); last = t; if (window.__fr.length < 3000) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
                for (let k = 0; k < Math.ceil(end / 100); k++) { await page.mouse.wheel(0, 100); await page.waitForTimeout(16); }
                await page.waitForTimeout(300);
                const fr = (await page.evaluate(() => window.__fr.slice(2))).sort((a, b) => a - b);
                const q = (p) => +fr[Math.min(fr.length - 1, Math.floor(fr.length * p))].toFixed(1);
                res.pacing = { frames: fr.length, p50: q(0.5), p95: q(0.95), max: q(1), over33: fr.filter((x) => x > 33.4).length };
            } finally {
                await ctx.close();
            }
            outp[`${key}·${variant}·${round}`] = res;
        }
    }
    return outp;
}

// ── The sheet outside a scene ──────────────────────────────────────────────────
// A `data-depth` attribute outside a `.depth` scene takes none of the sheet's rules.
async function leak(browser, cell) {
    const { ctx, page } = await open(browser, "/", cell);
    try {
        return await page.evaluate(() => {
            const host = document.createElement("div");
            host.innerHTML = '<div data-depth="figure"><div data-depth-lag="within">x</div></div><span data-depth="front">y</span><span data-depth="behind">z</span>';
            document.body.append(host);
            const read = (sel) => {
                const e = host.querySelector(sel);
                const cs = getComputedStyle(e);
                return { position: cs.position, zIndex: cs.zIndex, inset: cs.inset, animation: cs.animationName, overflow: cs.overflow };
            };
            const out = { figure: read('[data-depth="figure"]'), lag: read("[data-depth-lag]"), front: read('[data-depth="front"]'), behind: read('[data-depth="behind"]') };
            host.remove();
            return out;
        });
    } finally {
        await ctx.close();
    }
}

const FNS = { cover, scroll, still, name, restraint, cost, leak };
const browser = await pw[engine].launch({ headless: true, args: process.env.CRIT_GPU ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : [] });
try {
    rec.version = browser.version();
    for (const cell of cells) {
        for (const part of Object.keys(FNS)) {
            if (!parts.has(part)) continue;
            const k = `${part}·${cell.id}`;
            try {
                rec.cells[k] = await FNS[part](browser, cell);
            } catch (e) {
                rec.cells[k] = { failed: String(e).slice(0, 400) };
            }
            console.log(engine, k, JSON.stringify(rec.cells[k]).slice(0, 200));
            writeFileSync(out, JSON.stringify(rec, null, 1));
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rec, null, 1));
}
