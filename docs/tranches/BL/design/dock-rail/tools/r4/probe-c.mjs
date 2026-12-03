// probe-c.mjs <engine> <out.json> <cells> <trees>: the critic's round-3 probe
// (tools/critic-r3/probe.mjs), kept as the critic wrote it, with three changes for round 4:
// the rim pages default to 3000, 3930 and 9000 px (PAGES overrides), the trees' pages are
// served from slim-dist-c (tools/r4/slim-c), a stream's `behindAfterFirst` (its gap from the
// frame after the first in which the value moved), and a `veil` cell:
//   veil  reduced motion: fourier's dock shape (pdock) under daraksha's veil (veil=1), opened
//         then closed. Every frame: the largest opacity of the plate and its copies, and of
//         the seat regions and theirs.
// Each tree served from its slim-dist-c under http://<tree>.test.
//   rim   motion allowed, on pages 3000 and 9000 px tall, each scrolled through once first:
//           notch   twelve wheel notches of 100 px, 50 ms apart (the brief's case, a control);
//           eo      the page writes its own scroll each frame, an ease-out from 80 % to 10 %
//                   over 450 ms (a back-to-top or anchor glide a page drives), no wheel;
//           lin     the page writes its own scroll each frame, +3 % of the sweep a frame for
//                   15 frames (an autoscroll), no wheel;
//           smooth  scrollTo({ behavior: "smooth" }) from 5 % to 70 %;
//           pgdn    PageDown three times, 400 ms apart, from the top (the browser's own
//                   keyboard scroll);
//           end     End from 20 %.
//           drag    the scrollbar's thumb pressed and dragged 30 px a frame for 12 frames from
//                   10 % (classic scrollbars only; with overlay scrollbars it reads "no bar").
//         Every frame: the value given and the fraction each clip draws.
//   run   the critic's run page (mdock), reduced motion and motion allowed: a current seat
//         appears (none to the second), moves (second to fourth) and leaves (to none), 500 ms
//         apart. Every frame: the dock's box and each seat's box.
//   focus reduced motion and motion allowed: fourier's dock shape (pdock). Opened, a run seat
//         focused, then Escape (the keyboard's collapse). 300 ms later: where focus stands
//         (the seat's name, and whether it is inside a fade's copy), and the 20 ms reads
//         between.
//   trig  motion allowed, light and dark: a Select and a DropdownMenu on the dock's trigger,
//         each opened by a mouse press held 160 ms, then Escape. Every frame: the list's box
//         and the trigger's scale. The list's largest move from where it first stood, and
//         the trigger's smallest scale.
//   arim  motion allowed: two border rims set at once from 20 % to 80 % with no wheel or touch,
//         one carrying atlas's unlayered `transition: opacity` on its root, one carrying
//         none. Every frame: the fraction each stroke draws. The largest one-frame share of
//         the 60 % change, and how long the stroke took to land.
//   edge  reduced motion, cure only: fourier's dock shape (pdock), light. The closed rest,
//         then an open: the moment the fade's copies are placed, every animation is paused at
//         its start and the page is captured; then at its end; then let go and the open rest
//         captured. The same for a close. Each capture is compared with the rest it should
//         equal, over the region both boxes cover and over its top and bottom 3 px bands.
// One browser per run, a context per tree and cell; every page, context and the browser
// closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "rim,run,edge", treeArg = "cr3-base,cr3-cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, tree, process.env.SLIM_OUT ?? "slim-dist-c");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

const SAMPLER = `(src) => {
    const read = Function('return (' + src + ')')();
    const S = (window.__S = { rows: [], marks: [], on: true, t0: performance.now() });
    S.mark = (n) => S.marks.push({ n, t: +(performance.now() - S.t0).toFixed(1) });
    const tick = () => {
        if (!S.on) return;
        try { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), ...read() }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); }
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}`;
const sample = (page, src) => page.evaluate(([f, r]) => (0, eval)(f)(r), [SAMPLER, src]);
const stop = (page) => page.evaluate(() => { window.__S.on = false; return { rows: window.__S.rows, marks: window.__S.marks }; });
const mark = (page, n) => page.evaluate((x) => window.__S.mark(x), n);

// The fraction a clip draws, from its computed `inset()`: 1 - (the cut on the axis) / width.
const RIM_READ = `() => {
    const drawn = (el) => {
        const cp = getComputedStyle(el).clipPath;
        const m = /^inset\\((.*)\\)$/.exec(cp);
        if (!m) return null;
        let body = m[1];
        const ri = body.indexOf(' round ');
        if (ri >= 0) body = body.slice(0, ri);
        const toks = []; let depth = 0, cur = '';
        for (const ch of body) {
            if (ch === '(') depth++;
            if (ch === ')') depth--;
            if (ch === ' ' && depth === 0) { if (cur) toks.push(cur); cur = ''; } else cur += ch;
        }
        if (cur) toks.push(cur);
        const right = toks.length === 1 ? toks[0] : toks[1];
        const w = el.getBoundingClientRect().width;
        const expr = right.replace(/calc\\(/g, '(').replace(/(-?[\\d.]+(?:e-?\\d+)?)%/g, '($1*' + w + '/100)').replace(/(-?[\\d.]+(?:e-?\\d+)?)px/g, '($1)');
        return +(1 - Function('return ' + expr)() / w).toFixed(5);
    };
    const inset = document.querySelector('[data-testid=rim-inset]');
    const border = document.querySelector('[data-testid=rim-border]');
    return { y: scrollY, given: +inset.getAttribute('aria-valuenow'), fill: drawn(inset.querySelector('.scroll-progress-rim__fill')), stroke: drawn(border.querySelector('.scroll-progress-rim__stroke')), lag: getComputedStyle(inset).getPropertyValue('--_scroll-progress-rim-lag').trim() };
}`;

const max = () => document.documentElement.scrollHeight - innerHeight;

async function rimCase(page, name) {
    const M = await page.evaluate(max);
    const at = (f) => page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), Math.round(f * M));
    const frames = (src, arg) => page.evaluate(([s, a]) => (0, eval)(s)(a), [src, arg]);
    // Rest first, away from the case's start, and let any glide land.
    if (name === "notch") await at(0.05);
    else if (name === "eo") await at(0.8);
    else if (name === "lin") await at(0.1);
    else if (name === "smooth") await at(0.05);
    else if (name === "pgdn") await at(0);
    else if (name === "end") await at(0.2);
    else if (name === "drag") await at(0.1);
    await sleep(900);
    await sample(page, RIM_READ);
    await sleep(120);
    await mark(page, "go");
    if (name === "notch") {
        await page.mouse.move(720, 450);
        for (let i = 0; i < 12; i++) {
            await page.mouse.wheel(0, 100);
            await sleep(50);
        }
    } else if (name === "eo") {
        await frames(`(M) => new Promise((done) => {
            const from = 0.8 * M, to = 0.1 * M, T = 450; let t0 = null;
            const step = (now) => { if (t0 === null) t0 = now; const p = Math.min(1, (now - t0) / T); const e = 1 - Math.pow(1 - p, 3);
                window.scrollTo({ top: Math.round(from + (to - from) * e), behavior: 'instant' }); if (p < 1) requestAnimationFrame(step); else done(); };
            requestAnimationFrame(step); })`, M);
    } else if (name === "lin") {
        await frames(`(M) => new Promise((done) => { let n = 0;
            const step = () => { n++; window.scrollTo({ top: Math.round((0.1 + 0.03 * n) * M), behavior: 'instant' }); if (n < 15) requestAnimationFrame(step); else done(); };
            requestAnimationFrame(step); })`, M);
    } else if (name === "smooth") {
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: "smooth" }), Math.round(0.7 * M));
    } else if (name === "pgdn") {
        await page.evaluate(() => { document.activeElement?.blur?.(); document.body.focus(); });
        for (let i = 0; i < 3; i++) {
            await page.keyboard.press("PageDown");
            await sleep(400);
        }
    } else if (name === "drag") {
        const bar = await page.evaluate(() => {
            const w = innerWidth - document.documentElement.clientWidth;
            const H = innerHeight, sh = document.documentElement.scrollHeight, M = sh - H;
            const thumb = (H * H) / sh;
            return { w, x: innerWidth - w / 2, y: (scrollY / M) * (H - thumb) + thumb / 2 };
        });
        if (bar.w < 4) { await sleep(10); return { ...(await stop(page)), noBar: true }; }
        await page.mouse.move(bar.x, bar.y);
        await page.mouse.down();
        for (let i = 1; i <= 12; i++) { await page.mouse.move(bar.x, bar.y + 30 * i); await sleep(16); }
        await page.mouse.up();
    } else if (name === "end") {
        await page.evaluate(() => { document.activeElement?.blur?.(); document.body.focus(); });
        await page.keyboard.press("End");
    }
    await sleep(1100);
    return stop(page);
}

// The stream's figures: the ring's largest gap to the value given while the page moves (in %
// of the sweep), and how long the ring moves after the page's last scroll frame.
function rimFigures({ rows, marks, noBar }) {
    if (noBar) return { moved: false, noBar: true };
    const go = marks.find((m) => m.n === "go")?.t ?? 0;
    const r = rows.filter((x) => x.t >= go && x.fill != null);
    let first = -1, last = -1;
    for (let i = 1; i < r.length; i++) if (r[i].y !== r[i - 1].y) { if (first < 0) first = i; last = i; }
    if (first < 0) return { moved: false };
    let behind = 0;
    for (let i = first; i <= last; i++) behind = Math.max(behind, Math.abs(r[i].given - r[i].fill), Math.abs(r[i].given - r[i].stroke));
    // Round 4: the same from the frame after the first in which the value given moved.
    const g0 = r.findIndex((x, i) => i > 0 && x.given !== r[i - 1].given);
    let behindAfterFirst = 0;
    for (let i = Math.max(first, g0 + 1); g0 >= 0 && i <= last; i++) behindAfterFirst = Math.max(behindAfterFirst, Math.abs(r[i].given - r[i].fill), Math.abs(r[i].given - r[i].stroke));
    let on = 0;
    for (let i = last + 1; i < r.length; i++) if (Math.abs(r[i].fill - r[i - 1].fill) > 5e-4 || Math.abs(r[i].stroke - r[i - 1].stroke) > 5e-4) on = r[i].t - r[last].t;
    let step = 0;
    for (let i = first; i <= last; i++) step = Math.max(step, Math.abs(r[i].given - r[i - 1].given));
    const dts = r.slice(1).map((x, i) => x.t - r[i].t).sort((a, b) => a - b);
    return {
        moved: true,
        frames: last - first + 1,
        largestStep: +(step * 100).toFixed(2),
        firstStep: +(Math.abs(r[first].given - r[first - 1].given) * 100).toFixed(2),
        behind: +(behind * 100).toFixed(2),
        behindAfterFirst: +(behindAfterFirst * 100).toFixed(2),
        on: +on.toFixed(1),
        medianFrame: +dts[Math.floor(dts.length / 2)].toFixed(1),
        endGap: +(Math.max(Math.abs(r.at(-1).given - r.at(-1).fill), Math.abs(r.at(-1).given - r.at(-1).stroke)) * 100).toFixed(3),
    };
}

const RUN_READ = `() => {
    const root = document.querySelector('[data-testid=md]');
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.width].map((v) => Math.round(v * 10) / 10); };
    return { root: R(root), seats: [...root.querySelectorAll('[data-seat]')].map(R) };
}`;

function runFigures({ rows, marks }) {
    const out = [];
    for (let k = 0; k < marks.length; k++) {
        const t0 = marks[k].t, t1 = marks[k + 1]?.t ?? Infinity;
        // From the last frame before the change, so a change drawn in its first frame counts.
        const before = rows.filter((x) => x.t < t0).at(-1);
        const r = [...(before ? [before] : []), ...rows.filter((x) => x.t >= t0 && x.t < t1)];
        if (r.length < 3) continue;
        const a = r[0], z = r.at(-1);
        const span = (get) => Math.abs(get(z) - get(a));
        const most = (get) => { let m = 0; for (let i = 1; i < r.length; i++) m = Math.max(m, Math.abs(get(r[i]) - get(r[i - 1]))); return m; };
        const share = (get) => (span(get) > 0.5 ? +(most(get) / span(get)).toFixed(3) : null);
        const seatShares = a.seats.map((_, i) => share((x) => x.seats[i][1])).filter((v) => v != null);
        // Frames the root's width moved, and its width 60 ms before the next change (its rest).
        let rootFrames = 0;
        for (let i = 1; i < r.length; i++) if (Math.abs(r[i].root[1] - r[i - 1].root[1]) > 0.05) rootFrames++;
        out.push({
            change: marks[k].n,
            rootWidth: [a.root[1], z.root[1]],
            rootShare: share((x) => x.root[1]),
            rootFrames,
            seatWidthShare: seatShares.length ? Math.max(...seatShares) : null,
            seatsSum: +z.seats.reduce((s, x) => s + x[1], 0).toFixed(1),
        });
    }
    return out;
}

async function runCell(page) {
    await sample(page, RUN_READ);
    await sleep(200);
    for (const [n, i] of [["none-to-2nd", 1], ["2nd-to-4th", 3], ["4th-to-none", null]]) {
        await mark(page, n);
        await page.evaluate((x) => window.__md.mark(x), i);
        await sleep(500);
    }
    await mark(page, "end");
    return stop(page);
}

// ── edge: paused captures of the fade's first and last frames against the two rests ────
function decode(buf) {
    return PNG.sync.read(buf);
}
function diff(a, b, box) {
    // box in CSS px within the clip; the PNG is at the device scale.
    const k = a.width / box.cw;
    let maxd = 0, sum = 0, n = 0, at = null, over8 = 0;
    const x0 = Math.round(box.x * k), x1 = Math.round((box.x + box.w) * k), y0 = Math.round(box.y * k), y1 = Math.round((box.y + box.h) * k);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const i = (y * a.width + x) * 4;
        const d = Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]));
        if (d > maxd) { maxd = d; at = [+(x / k).toFixed(1), +(y / k).toFixed(1)]; }
        if (d > 8) over8++;
        sum += d; n++;
    }
    // `at` is in CSS px within the capture; `over8` counts device pixels off by more than 8.
    return { max: maxd, mean: +(sum / Math.max(1, n)).toFixed(3), at, over8 };
}

async function edgeCell(page) {
    const box = () => page.evaluate(() => { const r = document.querySelector("[data-testid=pd]").getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
    const shadow = () => page.evaluate(() => {
        const root = document.querySelector("[data-testid=pd]");
        return { root: getComputedStyle(root).boxShadow, copies: [...root.querySelectorAll(":scope > .dock-plate")].map((el) => ({ copy: el.getAttribute("data-copy") || "", shadow: getComputedStyle(el).boxShadow, opacity: getComputedStyle(el).opacity })) };
    });
    // Learn both rest boxes.
    await page.evaluate(() => window.__pd.expand()); await sleep(500);
    const open = await box();
    const restShadow = await shadow();
    await page.evaluate(() => window.__pd.collapse()); await sleep(500);
    const closed = await box();
    const ux0 = Math.min(open.x, closed.x) - 24, uy0 = Math.min(open.y, closed.y) - 24;
    const ux1 = Math.max(open.x + open.w, closed.x + closed.w) + 24, uy1 = Math.max(open.y + open.h, closed.y + closed.h) + 24;
    const clip = { x: Math.floor(ux0), y: Math.floor(uy0), width: Math.ceil(ux1 - ux0), height: Math.ceil(uy1 - uy0) };
    const ov = { x: Math.max(open.x, closed.x), y: Math.max(open.y, closed.y) };
    ov.w = Math.min(open.x + open.w, closed.x + closed.w) - ov.x; ov.h = Math.min(open.y + open.h, closed.y + closed.h) - ov.y;
    const inClip = (b) => ({ x: b.x - clip.x, y: b.y - clip.y, w: b.w, h: b.h, cw: clip.width });
    // The overlap less its corners (the corner radius), its top and bottom bands, and the
    // whole captured region.
    const rad = Math.min(ov.h, ov.w) / 2;
    const regions = {
        overlapCore: inClip({ x: ov.x + rad, y: ov.y + 4, w: Math.max(1, ov.w - 2 * rad), h: Math.max(1, ov.h - 8) }),
        overlapTopBand: inClip({ x: ov.x + rad, y: ov.y, w: Math.max(1, ov.w - 2 * rad), h: 3 }),
        overlapBottomBand: inClip({ x: ov.x + rad, y: ov.y + ov.h - 3, w: Math.max(1, ov.w - 2 * rad), h: 3 }),
        all: { x: 0, y: 0, w: clip.width, h: clip.height, cw: clip.width },
    };
    const shot = async () => decode(await page.screenshot({ clip, animations: "allow" }));
    const arm = () => page.evaluate(() => new Promise((resolve) => {
        const root = document.querySelector("[data-testid=pd]");
        const mo = new MutationObserver(() => {
            if (!root.querySelector(":scope > .dock-plate[data-copy]")) return;
            mo.disconnect();
            for (const a of document.getAnimations()) { a.pause(); a.currentTime = 0; }
            resolve(document.getAnimations().length);
        });
        mo.observe(root, { childList: true });
        setTimeout(() => { mo.disconnect(); resolve(-1); }, 2000);
    }));
    const toEnd = () => page.evaluate(() => { for (const a of document.getAnimations()) { const e = a.effect?.getComputedTiming?.(); if (e && Number.isFinite(e.endTime)) a.currentTime = e.endTime - 0.01; } });
    const letGo = () => page.evaluate(() => { for (const a of document.getAnimations()) a.play(); });
    const out = { open, closed, overlap: ov, clip, restShadow };
    for (const [dir, go] of [["open", "expand"], ["close", "collapse"]]) {
        const restA = await shot();
        const armed = arm();
        await page.evaluate((g) => window.__pd[g](), go);
        const n = await armed;
        await sleep(60);
        const t0 = await shot();
        const s0 = await shadow();
        await toEnd();
        await sleep(60);
        const t1 = await shot();
        await letGo();
        await sleep(500);
        const restB = await shot();
        const left = await page.evaluate(() => document.querySelectorAll("[data-copy]").length);
        if (process.env.PIXDIR) {
            const { mkdirSync } = await import("node:fs");
            mkdirSync(process.env.PIXDIR, { recursive: true });
            for (const [nm, img] of [["rest-before", restA], ["first", t0], ["last", t1], ["rest-after", restB]]) writeFileSync(join(process.env.PIXDIR, `${engine}${process.env.EDGE_STRIPES ? "-stripes" : ""}-${dir}-${nm}.png`), PNG.sync.write(img));
        }
        const cmp = (x, y) => Object.fromEntries(Object.entries(regions).map(([k, b]) => [k, diff(x, y, b)]));
        out[dir] = { animations: n, copiesLeft: left, firstVsRest: cmp(t0, restA), lastVsRest: cmp(t1, restB), restVsRest: cmp(restA, restB), shadowAtFirst: s0 };
    }
    return out;
}

async function focusCell(page, k = false) {
    const id = k ? "kd" : "pd";
    await page.evaluate((x) => window[`__${x}`].expand(), id);
    await sleep(500);
    await page.focus(k ? '[data-testid=kd] [aria-label=Back]' : '[data-testid=pd] [data-seat=b]');
    const before = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
    await page.keyboard.press("Escape");
    const reads = [];
    for (let i = 0; i < 15; i++) {
        reads.push(await page.evaluate(() => {
            const a = document.activeElement;
            return { name: a?.getAttribute?.("aria-label") ?? a?.tagName, inCopy: !!a?.closest?.("[data-copy]"), copies: document.querySelectorAll("[data-copy]").length };
        }));
        await sleep(20);
    }
    const expanded = await page.evaluate((x) => document.querySelector(`[data-testid=${x}]`).classList.contains("expanded"), id);
    return { before, expandedAfter: expanded, final: reads.at(-1), reads: reads.map((r) => `${r.name}${r.inCopy ? "(copy)" : ""}/${r.copies}`).join(" ") };
}

async function trigCell(page) {
    const out = {};
    for (const [name, sel, list] of [["select", "[data-testid=trig-select]", "[role=listbox]"], ["dropdown", "[data-testid=trig-dropdown]", "[role=menu]"]]) {
        await sample(page, `() => { const l = document.querySelector('${list}'); const t = document.querySelector('${sel}'); const r = l ? l.getBoundingClientRect() : null; return { l: r ? [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 100) / 100) : null, s: +getComputedStyle(t).scale.split(' ')[0] || 1 }; }`);
        const b = await page.locator(sel).boundingBox();
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.mouse.down();
        await sleep(160);
        await page.mouse.up();
        await sleep(400);
        await page.keyboard.press("Escape");
        await sleep(500);
        const { rows } = await stop(page);
        const shown = rows.filter((r) => r.l && r.l[2] > 0);
        let moves = 0;
        if (shown.length) { const [x0, y0] = shown[0].l; for (const r of shown) moves = Math.max(moves, Math.hypot(r.l[0] - x0, r.l[1] - y0)); }
        out[name] = { frames: shown.length, moves: +moves.toFixed(2), minScale: Math.min(...rows.map((r) => r.s)) };
        await page.mouse.move(5, 5);
        await sleep(300);
    }
    return out;
}

async function arimCell(page) {
    const READ = `() => { const f = (q) => { const el = document.querySelector(q + ' .scroll-progress-rim__stroke'); const m = /^inset\\((.*)\\)$/.exec(getComputedStyle(el).clipPath); return m ? m[1] : null; }; return { a: f('[data-testid=ar-atlas]'), p: f('[data-testid=ar-plain]'), w: document.querySelector('[data-testid=ar-plain]').getBoundingClientRect().width, tr: getComputedStyle(document.querySelector('[data-testid=ar-atlas]')).transitionProperty }; }`;
    await sample(page, READ);
    await sleep(200);
    await mark(page, "go");
    await page.evaluate(() => window.__ar.set(0.8));
    await sleep(900);
    const { rows, marks } = await stop(page);
    const go = marks[0].t;
    // The clip is `inset(0 <right> 0 0)` horizontally: the drawn share is 1 - right/width.
    const frac = (txt, w) => { const toks = txt.split(" "); const right = toks[1] ?? toks[0]; const px = right.endsWith("%") ? (parseFloat(right) / 100) * w : parseFloat(right); return 1 - px / w; };
    const out = {};
    for (const k of ["a", "p"]) {
        const r = rows.filter((x) => x.t >= go - 20).map((x) => ({ t: x.t, f: frac(x[k], x.w) }));
        const before = rows.filter((x) => x.t < go).at(-1);
        const series = [...(before ? [{ t: before.t, f: frac(before[k], before.w) }] : []), ...r];
        let most = 0, lastMove = 0;
        for (let i = 1; i < series.length; i++) { const d = Math.abs(series[i].f - series[i - 1].f); most = Math.max(most, d); if (d > 5e-4) lastMove = series[i].t - go; }
        out[k === "a" ? "atlasRule" : "noHostRule"] = { share: +(most / 0.6).toFixed(3), landsIn: +lastMove.toFixed(1), end: +series.at(-1).f.toFixed(4) };
    }
    out.atlasTransitionProperty = rows.at(-1).tr;
    return out;
}

async function veilCell(page) {
    await sample(page, `() => {
        const root = document.querySelector('[data-testid=pd]');
        const op = (el) => +getComputedStyle(el).opacity;
        const plates = [...root.querySelectorAll(':scope > .dock-plate')];
        const regions = [...root.querySelectorAll(':scope > .dock-controls > :is(.dock-persistent, .dock-layers)')];
        return { plate: Math.max(0, ...plates.map(op)), region: Math.max(0, ...regions.map(op)), copies: root.querySelectorAll('[data-copy]').length };
    }`);
    await sleep(200);
    await mark(page, "open");
    await page.evaluate(() => window.__pd.expand());
    await sleep(600);
    await mark(page, "close");
    await page.evaluate(() => window.__pd.collapse());
    await sleep(600);
    const { rows } = await stop(page);
    const most = (k) => +Math.max(...rows.map((r) => r[k] ?? 0)).toFixed(3);
    return { frames: rows.length, plateMost: most("plate"), regionMost: most("region"), copiesMost: most("copies") };
}

const browser = await pw[engine].launch({ headless: true });
const result = { engine, version: browser.version(), when: new Date().toISOString(), cells: {} };
try {
    for (const tree of trees) {
        const base = `http://${tree}.test/slim/`;
        if (cells.includes("rim")) {
            for (const h of (process.env.PAGES ? process.env.PAGES.split(",").map(Number) : [3000, 3930, 9000])) {
                for (const name of (process.env.CASES ? process.env.CASES.split(",") : ["notch", "eo", "lin", "smooth", "pgdn", "end", "drag"])) {
                    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "no-preference" });
                    try {
                        await route(ctx, tree);
                        const page = await ctx.newPage();
                        await page.goto(`${base}?c=crim&h=${h}`);
                        await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                        // Scroll the page through once, so its first scroll is not read.
                        const M = await page.evaluate(max);
                        for (const f of [0.25, 0.5, 0.75, 1, 0]) { await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), Math.round(f * M)); await sleep(150); }
                        const raw = await rimCase(page, name);
                        result.cells[`${tree}/rim/${h}/${name}`] = rimFigures(raw);
                        // RAW=1: the frames from the case's start, as [ms from go, value given, fill drawn, lag].
                        if (process.env.RAW) { const go = raw.marks?.find((m) => m.n === "go")?.t ?? 0; result.cells[`${tree}/rim/${h}/${name}`].trace = (raw.rows ?? []).filter((x) => x.t >= go && x.fill != null).slice(0, 60).map((x) => [+(x.t - go).toFixed(1), x.given, x.fill, x.lag]); }
                        await page.close();
                    } catch (e) {
                        result.cells[`${tree}/rim/${h}/${name}`] = { error: String(e) };
                    } finally {
                        await ctx.close();
                    }
                }
            }
        }
        if (cells.includes("run")) {
            for (const rm of ["reduce", "no-preference"]) {
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: rm });
                try {
                    await route(ctx, tree);
                    const page = await ctx.newPage();
                    await page.goto(`${base}?c=mdock`);
                    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                    await sleep(300);
                    result.cells[`${tree}/run/${rm}`] = runFigures(await runCell(page));
                    await page.close();
                } catch (e) {
                    result.cells[`${tree}/run/${rm}`] = { error: String(e) };
                } finally {
                    await ctx.close();
                }
            }
        }
        for (const cell of ["focus", "kfocus"]) if (cells.includes(cell)) {
            for (const rm of ["reduce", "no-preference"]) {
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: rm });
                try {
                    await route(ctx, tree);
                    const page = await ctx.newPage();
                    await page.goto(`${base}?c=${cell === "kfocus" ? "kdock" : "pdock"}`);
                    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                    await sleep(300);
                    result.cells[`${tree}/${cell}/${rm}`] = await focusCell(page, cell === "kfocus");
                    await page.close();
                } catch (e) {
                    result.cells[`${tree}/${cell}/${rm}`] = { error: String(e) };
                } finally {
                    await ctx.close();
                }
            }
        }
        if (cells.includes("arim")) {
            for (const rm of ["no-preference", "reduce"]) {
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: rm });
                try {
                    await route(ctx, tree);
                    const page = await ctx.newPage();
                    await page.goto(`${base}?c=arim`);
                    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                    await sleep(600);
                    result.cells[`${tree}/arim/${rm}`] = await arimCell(page);
                    await page.close();
                } catch (e) {
                    result.cells[`${tree}/arim/${rm}`] = { error: String(e) };
                } finally {
                    await ctx.close();
                }
            }
        }
        if (cells.includes("trig")) {
            for (const scheme of ["light", "dark"]) {
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "no-preference" });
                try {
                    await route(ctx, tree);
                    const page = await ctx.newPage();
                    await page.goto(`${base}?c=trig${scheme === "dark" ? "&scheme=dark" : ""}`);
                    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                    await sleep(300);
                    result.cells[`${tree}/trig/${scheme}`] = await trigCell(page);
                    await page.close();
                } catch (e) {
                    result.cells[`${tree}/trig/${scheme}`] = { error: String(e) };
                } finally {
                    await ctx.close();
                }
            }
        }
        if (cells.includes("veil")) {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
            try {
                await route(ctx, tree);
                const page = await ctx.newPage();
                await page.goto(`${base}?c=pdock&veil=1`);
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                await sleep(300);
                result.cells[`${tree}/veil`] = await veilCell(page);
                await page.close();
            } catch (e) {
                result.cells[`${tree}/veil`] = { error: String(e) };
            } finally {
                await ctx.close();
            }
        }
        if (cells.includes("edge")) {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
            try {
                await route(ctx, tree);
                const page = await ctx.newPage();
                // EDGE_STRIPES=1: the striped page behind the dock (the critic's pdock copy).
                await page.goto(`${base}?c=pdock${process.env.EDGE_STRIPES ? "&stripes=1" : ""}`);
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
                await sleep(300);
                result.cells[`${tree}/edge`] = await edgeCell(page);
                await page.close();
            } catch (e) {
                result.cells[`${tree}/edge`] = { error: String(e) };
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log(JSON.stringify(result.cells, null, 0).slice(0, 200));
