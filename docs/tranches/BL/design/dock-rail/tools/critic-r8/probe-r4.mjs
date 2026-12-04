// Round 7's copy of the round-6 critic's copy of the seat's tools/r4/probe.mjs: the rim read adds each
// glide's current time and the timeline's (`ct`, `tl`), so a frame that draws a jump whole shows
// whether the glide stood before its start then. REPEAT=n reads each rim cell n times; RIM_RM=reduce
// (or motion) reads the rim's cells in that variant only; a page has 60 s to load.
// probe.mjs <engine> <out.json> <cells> <trees>: round 3's cells on its witness page
// (tools/r3/slim), each tree served from its slim-dist under http://<tree>.test.
//   rim    on pages 3000, 3930 and 9000 px tall, motion allowed:
//            notches  twelve wheel notches of 100 px, 50 ms apart;
//            flick    per-frame steps rising to 6.3 % of the sweep and falling back, written
//                     by the page frame by frame (no wheel);
//            jw<n>    a jump to 80 %, then a 40 px write in the first frame n ms later
//                     (n = 16, 50, 110, 150);
//            jj       a jump to 80 %, then a jump to 20 % 50 ms later;
//            jn       a jump to 50 %, then twelve wheel notches from 110 ms in.
//          With reduced motion, the jump cells again on the 3000 px page. Each page is
//          scrolled through once before it is read (WARM).
//   dock   reduced motion. Before each change the dock is opened and closed once to learn
//          both rest boxes; points inside the region both boxes cover (the overlap) and in
//          the part only one covers are then read every frame: the composite alpha of
//          every glass layer over the point (1 - prod(1 - opacity), each layer's clip-path
//          tested with Path2D, any other clip read as the layer's box) and how many of them
//          carry a backdrop-filter.
//            pdock     fourier's shape (persistent seats, a rim in the box): open, a site
//                      seat's own fade, the name seat's colour and opacity fade, close; in
//                      an unmarked and a marked run.
//            pfold     the same dock over a scrolling page: open, then wheel notches fold it.
//            kdock     keyframes' shape (#persistent Play): open, close.
//            quick     (only with ONLY=quick) pdock opened, then closed 70 ms into the fade.
//            rail      round 2's rail page, run=direct and run=group: on the vertical and the
//                      horizontal dock, open, a seat change (first to third), close.
//   pix    reduced motion, the rail page striped (round 2's cell, as built only): every
//          animation paused in the frame after the change and seeked through the fade, a
//          screenshot at each step. PNGs (CSS pixels) to $PIXDIR, else <out>.pix/.
//   trig   motion allowed: a Select and a DropdownMenu on the dock's trigger, opened by the
//          keyboard and by a press (mouse; in Chromium also a held touch), then Escape. Then
//          the trigger's paint at rest, hovered and pressed, light and dark.
// One browser per run, a context per tree and cell; every page, context and the browser
// closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "rim,dock,pix,trig", treeArg = "r4-base,r4-cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PIX = process.env.PIXDIR ?? `${outPath}.pix`;
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;

function route(ctx, tree) {
    const dist = join(TREES, tree, process.env.SLIM_OUT ?? "slim-dist");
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
    // the round-6 critic's: the lag the rim's root and its fill compute, and whether the root's glide is still pending
    const lagOf = (el) => getComputedStyle(el).getPropertyValue('--_scroll-progress-rim-lag').trim();
    const fillEl = inset.querySelector('.scroll-progress-rim__fill');
    return { y: scrollY, given: +inset.getAttribute('aria-valuenow'), fill: drawn(fillEl), stroke: drawn(border.querySelector('.scroll-progress-rim__stroke')), lag: lagOf(inset), fillLag: lagOf(fillEl), pend: inset.getAnimations().map((a) => (a.pending ? 'p' : a.playState[0])).join(''), ct: inset.getAnimations().map((a) => (a.currentTime == null ? null : +(+a.currentTime).toFixed(2))), tl: +(+document.timeline.currentTime).toFixed(2) };
}`;

// Every frame of a dock: its box, the overlap points' composite, the persistent seats and a
// rim in its box (each real one and any copy), the site seats' fades, the run's seats.
const DOCK_READ = (sel) => `() => {
    const root = document.querySelector('${sel}');
    const R = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10); };
    const eff = (el) => { let o = 1; for (let e = el; e && e !== document.documentElement; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return +o.toFixed(4); };
    const alphaOf = (c) => { const m = /rgba?\\(([^)]*)\\)/.exec(c); if (!m) return c === 'transparent' ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? +p[3] : 1; };
    const cv = (window.__cv ||= document.createElement('canvas').getContext('2d'));
    const layers = [...root.querySelectorAll(':scope > .dock-plate')].map((el) => {
        const cs = getComputedStyle(el), r = el.getBoundingClientRect();
        const k = el.offsetWidth ? r.width / el.offsetWidth : 1;
        const bf = (cs.backdropFilter || cs.webkitBackdropFilter || 'none') !== 'none';
        const m = /^path\\((?:(evenodd|nonzero),\\s*)?"(.*)"\\)$/s.exec(cs.clipPath);
        return { r, k, o: eff(el), bf, glass: bf || alphaOf(cs.backgroundColor) > 0, path: m ? new Path2D(m[2]) : null, rule: m && m[1] ? m[1] : 'nonzero', clip: cs.clipPath, copy: el.getAttribute('data-copy') || '' };
    });
    const pts = (window.__pts || []).map((p) => {
        let keep = 1, bd = 0;
        for (const L of layers) {
            if (L.o < 0.001 || !L.glass) continue;
            if (p.x < L.r.left || p.x > L.r.right || p.y < L.r.top || p.y > L.r.bottom) continue;
            if (L.path && !cv.isPointInPath(L.path, (p.x - L.r.left) / L.k, (p.y - L.r.top) / L.k, L.rule)) continue;
            keep *= 1 - L.o;
            if (L.bf) bd++;
        }
        return [+(1 - keep).toFixed(4), bd];
    });
    const real = (q) => [...root.querySelectorAll(q)].find((el) => !el.closest('[data-copy]'));
    const copies = (q) => [...root.querySelectorAll(q)].filter((el) => !!el.closest('[data-copy]')).map((el) => ({ r: R(el), o: eff(el) }));
    const box = (el) => (el ? { r: R(el), o: eff(el) } : null);
    const rimQ = '[data-testid=pd-rim] .scroll-progress-rim__stroke';
    const site = root.querySelector('[data-site-fade]'), hd = root.querySelector('.hd-name');
    const run = root.querySelector('.dock-run');
    return {
        root: R(root),
        n: layers.length,
        pts,
        ps: box(real('[data-p=start]')), psc: copies('[data-p=start]'),
        pe: box(real('[data-p=end]')), pec: copies('[data-p=end]'),
        rim: box(real(rimQ)), rimc: copies(rimQ),
        site: site ? +getComputedStyle(site).opacity : null, siteTr: site ? getComputedStyle(site).transitionProperty : null,
        hd: hd ? +getComputedStyle(hd).opacity : null, hdc: hd ? getComputedStyle(hd).color : null, hdTr: hd ? getComputedStyle(hd).transitionProperty : null,
        seats: [...root.querySelectorAll('[data-seat]')].filter((s) => !s.closest('[data-copy]')).map(R),
        marked: run && run.hasAttribute('data-marked') ? 1 : 0,
    };
}`;

async function open(ctx, tree, q) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(`http://${tree}.test/slim/?${q}`, { waitUntil: "load", timeout: 60000 });
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) errs.push(err);
    await sleep(400);
    return { page, errs };
}

// A jump to `to` of the sweep in one animation frame, then in the first frame at least
// `after` ms later either a 40 px write (`then` null) or a jump to `then`.
const JUMP_THEN = `([to, after, then]) => new Promise((done) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    requestAnimationFrame((t0) => {
        window.__S.mark('jump');
        scrollTo({ top: max * to, behavior: 'instant' });
        if (after == null) return done();
        const next = (t) => {
            if (t - t0 < after) return requestAnimationFrame(next);
            window.__S.mark('write');
            scrollTo({ top: then == null ? max * to + 40 : max * then, behavior: 'instant' });
            done();
        };
        requestAnimationFrame(next);
    });
})`;
// Scroll the whole page once before sampling, so a jump finds its tiles drawn: the first
// sampling showed a 60 to 70 ms frame after every jump, on the base as on the cure.
const WARM = `async () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    for (const f of [0.2, 0.4, 0.6, 0.8, 1, 0.5, 0]) {
        scrollTo({ top: max * f, behavior: 'instant' });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
}`;
const FLICK = [0.5, 1.5, 3, 4.5, 6, 6.3, 5.5, 4.5, 3.5, 2.5, 1.8, 1.2, 0.8, 0.5, 0.3, 0.2];

async function notches(page, n = 12) {
    await mark(page, "notches");
    for (let k = 0; k < n; k++) {
        await page.mouse.wheel(0, 100);
        await sleep(50);
    }
    await mark(page, "notches-end");
}

async function rim(ctx, tree, reduce) {
    const out = {};
    const heights = reduce ? [3000] : [3000, 3930, 9000];
    const names = reduce ? ["jw16", "jw50", "jw110", "jw150", "jj", "jn"] : ["notches", "flick", "jw16", "jw50", "jw110", "jw150", "jj", "jn"];
    for (const h of heights) {
        for (const rep of names.flatMap((n) => Array.from({ length: Number(process.env.REPEAT ?? 1) }, (_, i) => [n, i]))) {
            const [name, ri] = rep;
            if (ONLY && !ONLY.includes(name)) continue;
            const { page, errs } = await open(ctx, tree, `c=crim&h=${h}`);
            try {
                await page.mouse.move(720, 450);
                await page.evaluate((f) => (0, eval)(f)(), WARM);
                await sleep(900);
                await sample(page, RIM_READ);
                await sleep(300);
                if (name === "notches") await notches(page);
                else if (name === "flick") {
                    await page.evaluate((steps) => new Promise((done) => {
                        const max = document.documentElement.scrollHeight - innerHeight;
                        let i = 0;
                        window.__S.mark("notches");
                        const go = () => {
                            if (i >= steps.length) { window.__S.mark("notches-end"); return done(); }
                            scrollBy({ top: (steps[i++] / 100) * max, behavior: "instant" });
                            requestAnimationFrame(go);
                        };
                        requestAnimationFrame(go);
                    }), FLICK);
                } else if (name === "jn") {
                    await page.evaluate(([f, a]) => (0, eval)(f)(a), [JUMP_THEN, [0.5, null, null]]);
                    await sleep(110);
                    await notches(page);
                } else if (name === "jj") await page.evaluate(([f, a]) => (0, eval)(f)(a), [JUMP_THEN, [0.8, 50, 0.2]]);
                else await page.evaluate(([f, a]) => (0, eval)(f)(a), [JUMP_THEN, [0.8, Number(name.slice(2)), null]]);
                await sleep(900);
                out[`h${h}-${name}${ri ? `#${ri}` : ""}`] = { errs, ...(await stop(page)) };
            } finally {
                await page.close();
            }
        }
    }
    return out;
}

// Rest boxes before and after a change, read once without sampling; then the points.
const rootBox = (page, sel) => page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, sel);
function points(A, B) {
    const x0 = Math.max(A[0], B[0]), y0 = Math.max(A[1], B[1]);
    const x1 = Math.min(A[0] + A[2], B[0] + B[2]), y1 = Math.min(A[1] + A[3], B[1] + B[3]);
    const pts = [];
    if (x1 - x0 > 4 && y1 - y0 > 4) {
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0;
        for (const [dx, dy] of [[0, 0], [-0.3, 0], [0.3, 0], [0, -0.3], [0, 0.3]]) pts.push({ x: cx + dx * w, y: cy + dy * h, o: 1 });
    }
    const inside = (p, Q) => p.x >= Q[0] && p.x <= Q[0] + Q[2] && p.y >= Q[1] && p.y <= Q[1] + Q[3];
    const big = A[2] * A[3] > B[2] * B[3] ? A : B, small = big === A ? B : A;
    const wide = big[2] >= big[3];
    for (const f of [0.12, 0.88]) {
        const p = wide ? { x: big[0] + f * big[2], y: big[1] + big[3] / 2, o: 0 } : { x: big[0] + big[2] / 2, y: big[1] + f * big[3], o: 0 };
        if (!inside(p, small)) pts.push(p);
    }
    return pts;
}

async function change(page, sel, read, name, act, undo, out, wait = 600) {
    await act();
    await sleep(wait);
    const B = await rootBox(page, sel);
    await undo();
    await sleep(wait);
    const A = await rootBox(page, sel);
    const pts = points(A, B);
    await page.evaluate((p) => (window.__pts = p), pts);
    await sample(page, read);
    await sleep(100);
    await mark(page, name);
    await act();
    await sleep(wait);
    out[name] = { A, B, pts, ...(await stop(page)) };
}

async function dock(ctx, tree) {
    const out = {};
    const go = (page, f) => () => page.evaluate(f);
    for (const run of ["unmarked", "marked"]) {
        if (ONLY && !ONLY.includes(`pdock-${run}`)) continue;
        const { page, errs } = await open(ctx, tree, `c=pdock&run=${run}`);
        try {
            const sel = "[data-testid=pd]", read = DOCK_READ(sel), rec = {};
            await change(page, sel, read, "open", go(page, () => window.__pd.expand()), go(page, () => window.__pd.collapse()), rec);
            for (const [name, on, off] of [["site", () => window.__pd.fade(true), () => window.__pd.fade(false)], ["name", () => window.__pd.dim(true), () => window.__pd.dim(false)]]) {
                await sample(page, read);
                await sleep(100);
                await mark(page, name);
                await page.evaluate(on);
                await sleep(500);
                rec[name] = await stop(page);
                await page.evaluate(off);
                await sleep(400);
            }
            await change(page, sel, read, "close", go(page, () => window.__pd.collapse()), go(page, () => window.__pd.expand()), rec);
            out[`pdock-${run}`] = { errs, ...rec };
        } finally {
            await page.close();
        }
    }
    if (!ONLY || ONLY.includes("pfold")) {
        const { page, errs } = await open(ctx, tree, "c=pdock&fold=1");
        try {
            const sel = "[data-testid=pd]", read = DOCK_READ(sel), rec = {};
            await page.mouse.move(720, 600);
            await page.evaluate(() => window.__pd.expand());
            await sleep(600);
            const B = await rootBox(page, sel);
            await page.evaluate(() => window.__pd.collapse());
            await sleep(600);
            const A = await rootBox(page, sel);
            await page.evaluate(() => window.__pd.expand());
            await sleep(600);
            await page.evaluate((p) => (window.__pts = p), points(A, B));
            await sample(page, read);
            await sleep(100);
            await notches(page, 4);
            await sleep(600);
            rec.fold = { A: B, B: A, pts: points(A, B), ...(await stop(page)) };
            out.pfold = { errs, ...rec };
        } finally {
            await page.close();
        }
    }
    if (!ONLY || ONLY.includes("kdock")) {
        const { page, errs } = await open(ctx, tree, "c=kdock");
        try {
            const sel = "[data-testid=kd]", read = DOCK_READ(sel), rec = {};
            await change(page, sel, read, "open", go(page, () => window.__kd.expand()), go(page, () => window.__kd.collapse()), rec);
            await change(page, sel, read, "close", go(page, () => window.__kd.collapse()), go(page, () => window.__kd.expand()), rec);
            out.kdock = { errs, ...rec };
        } finally {
            await page.close();
        }
    }
    if (ONLY && ONLY.includes("quick")) {
        // A change that lands while the fade of the last one runs: open, then close 70 ms in.
        const { page, errs } = await open(ctx, tree, "c=pdock");
        try {
            const sel = "[data-testid=pd]", read = DOCK_READ(sel), rec = {};
            const ex = () => page.evaluate(() => window.__pd.expand()), co = () => page.evaluate(() => window.__pd.collapse());
            await ex();
            await sleep(600);
            const B = await rootBox(page, sel);
            await co();
            await sleep(600);
            const A = await rootBox(page, sel);
            await page.evaluate((p) => (window.__pts = p), points(A, B));
            await sample(page, read);
            await sleep(100);
            await mark(page, "quick");
            await ex();
            await sleep(70);
            await co();
            await sleep(600);
            rec.quick = { A, B, pts: points(A, B), ...(await stop(page)) };
            out.pquick = { errs, ...rec };
        } finally {
            await page.close();
        }
    }
    for (const run of ["direct", "group"]) {
        if (ONLY && !ONLY.includes(`rail-${run}`)) continue;
        const { page, errs } = await open(ctx, tree, `c=rail&run=${run}`);
        try {
            const rec = {};
            for (const k of ["v", "h"]) {
                const sel = `[data-testid=rail-${k}]`, read = DOCK_READ(sel);
                const ex = () => page.evaluate((x) => window.__rail.expand(x), k), co = () => page.evaluate((x) => window.__rail.collapse(x), k);
                await change(page, sel, read, `${k}-open`, ex, co, rec);
                await sample(page, read);
                await sleep(100);
                await mark(page, `${k}-seat`);
                await page.evaluate(() => window.__rail.seat(2));
                await sleep(600);
                rec[`${k}-seat`] = await stop(page);
                await change(page, sel, read, `${k}-close`, co, ex, rec);
                await page.evaluate(() => window.__rail.seat(0));
                await sleep(400);
            }
            out[`rail-${run}`] = { errs, ...rec };
        } finally {
            await page.close();
        }
    }
    return out;
}

// Pause every animation in the frame after the change, then seek them together.
const PAUSE = `() => new Promise((done) => requestAnimationFrame(() => {
    const runs = document.getAnimations();
    for (const a of runs) a.pause();
    window.__runs = runs;
    done(runs.length);
}))`;
const SEEK = `(t) => new Promise((done) => { for (const a of window.__runs) a.currentTime = t; requestAnimationFrame(() => requestAnimationFrame(done)); })`;

async function pix(ctx, tree, engineName) {
    const out = {};
    const clips = { v: { x: 300, y: 40, width: 140, height: 380 }, h: { x: 820, y: 40, width: 380, height: 110 } };
    const dir = join(PIX, `${engineName}-${tree}`);
    mkdirSync(dir, { recursive: true });
    const { page, errs } = await open(ctx, tree, "c=rail&run=group&bg=1");
    try {
        await page.addStyleTag({ content: ".glass-dock .dock-controls { visibility: hidden !important; }" });
        await sleep(300);
        for (const k of ["v", "h"]) {
            const clip = clips[k];
            const shot = (name) => page.screenshot({ path: join(dir, `${name}.png`), clip, animations: "allow", scale: "css" });
            for (const step of ["open", "close"]) {
                const key = `built-${k}-${step}`;
                const box = () => rootBox(page, `[data-testid=rail-${k}]`);
                const before = await box();
                await page.evaluate((x) => { document.querySelector(`[data-testid=rail-${x}]`).style.visibility = "hidden"; }, k);
                await sleep(100);
                await shot(`${key}-page`);
                await page.evaluate((x) => { document.querySelector(`[data-testid=rail-${x}]`).style.visibility = ""; }, k);
                await sleep(200);
                await shot(`${key}-before`);
                const runs = await page.evaluate(([f, x, s]) => { window.__rail[s === "open" ? "expand" : "collapse"](x); return (0, eval)(f)(); }, [PAUSE, k, step]);
                const seeks = [];
                for (const t of [0, 17.5, 35, 52.5, 70, 87.5, 105, 122.5, 140]) {
                    await page.evaluate(([f, x]) => (0, eval)(f)(x), [SEEK, t]);
                    await shot(`${key}-t${t}`);
                    seeks.push(t);
                }
                await page.evaluate(() => { for (const a of window.__runs) a.finish(); });
                await sleep(500);
                await shot(`${key}-after`);
                out[key] = { before, after: await box(), runs, seeks, clip };
            }
        }
        out["built-errs"] = errs;
    } finally {
        await page.close();
    }
    return out;
}

const TRIG_READ = (sel) => `() => {
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 100) / 100); };
    const t = document.querySelector('${sel}');
    const w = document.querySelector('[data-reka-popper-content-wrapper]');
    return { trig: R(t), list: w ? R(w) : null, scale: getComputedStyle(t).scale, active: t.matches(':active') ? 1 : 0 };
}`;

async function trig(ctx, tree, touch, scheme) {
    const out = { errs: [] };
    const q = `c=trig${scheme === "dark" ? "&scheme=dark" : ""}`;
    if (scheme === "light") {
        for (const which of ["select", "dropdown"]) {
            const sel = `[data-testid=trig-${which}]`;
            for (const how of touch ? ["press"] : ["key", "press"]) {
                const { page, errs } = await open(ctx, tree, q);
                out.errs.push(...errs);
                try {
                    const box = await page.locator(sel).boundingBox();
                    out.rest ??= {};
                    out.rest[which] = [box.x, box.y, box.width, box.height];
                    const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
                    if (how === "key") {
                        await page.focus(sel);
                        await sample(page, TRIG_READ(sel));
                        await mark(page, "down");
                        await page.keyboard.press("Enter");
                        await sleep(600);
                        await mark(page, "esc");
                        await page.keyboard.press("Escape");
                        await sleep(600);
                    } else {
                        const cdp = touch ? await ctx.newCDPSession(page) : null;
                        const tp = (type) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: cx, y: cy, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
                        if (!touch) await page.mouse.move(cx, cy);
                        await sleep(300);
                        await sample(page, TRIG_READ(sel));
                        await sleep(80);
                        await mark(page, "down");
                        if (touch) await tp("touchStart");
                        else await page.mouse.down();
                        await sleep(touch ? 240 : 160);
                        await mark(page, "up");
                        if (touch) await tp("touchEnd");
                        else await page.mouse.up();
                        await sleep(600);
                        await mark(page, "esc");
                        await page.keyboard.press("Escape");
                        await sleep(600);
                    }
                    out[`${which}-${how}`] = await stop(page);
                } finally {
                    await page.close();
                }
            }
        }
    }
    if (!touch) {
        const { page, errs } = await open(ctx, tree, q);
        out.errs.push(...errs);
        try {
            const read = () => page.evaluate(() => {
                const t = document.querySelector("[data-testid=trig-select]");
                const cs = getComputedStyle(t);
                return { bg: cs.backgroundColor, scale: cs.scale, active: t.matches(":active") };
            });
            const box = await page.locator("[data-testid=trig-select]").boundingBox();
            const rest = await read();
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
            await sleep(400);
            const hover = await read();
            await page.mouse.down();
            await sleep(400);
            const press = await read();
            await page.mouse.up();
            await page.keyboard.press("Escape");
            out.paint = { rest, hover, press };
        } finally {
            await page.close();
        }
    }
    return out;
}

const res = { engine, cells, trees, started: new Date().toISOString(), out: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch({}); // the round-6 critic's copy: the default headless shell, no GPU flags
res.browser = browser.version();
try {
    for (const cell of cells) {
        const variants =
            cell === "rim" ? (process.env.RIM_RM ? [[process.env.RIM_RM]] : [["motion"], ["reduce"]])
            : cell === "dock" || cell === "pix" ? [["reduce"]]
            : engine === "chromium" ? [["mouse", "light"], ["mouse", "dark"], ["touch", "light"]] : [["mouse", "light"], ["mouse", "dark"]];
        for (const tree of trees) {
            for (const [v, scheme = "light"] of variants) {
                const reduce = v === "reduce";
                const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: reduce ? "reduce" : "no-preference", hasTouch: v === "touch" });
                const key = `${cell}/${tree}/${v}${cell === "trig" ? `-${scheme}` : ""}`;
                try {
                    await route(ctx, tree);
                    if (cell === "rim") res.out[key] = await rim(ctx, tree, reduce);
                    else if (cell === "dock") res.out[key] = await dock(ctx, tree);
                    else if (cell === "pix") res.out[key] = await pix(ctx, tree, engine);
                    else if (cell === "trig") res.out[key] = await trig(ctx, tree, v === "touch", scheme);
                } catch (e) {
                    res.out[key] = { error: String((e && e.stack) || e) };
                } finally {
                    await ctx.close();
                }
                console.log("done", key);
            }
        }
    }
} finally {
    await browser.close();
    res.ended = new Date().toISOString();
    writeFileSync(outPath, JSON.stringify(res));
}
