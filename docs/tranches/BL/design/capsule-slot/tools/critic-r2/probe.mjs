// The critic's copy, round 2: TREES is ../../trees; IDENT_Q sets the ident cell's query; RM_EXTRA
// adds to the rm cell's; new cells idle, gap390, hostedge, hosttoken, rmveil and inflight2 (at the end).
// probe.mjs <engine> <out.json> <cells> [widths] [schemes]: the capsule's browser witness, round 2.
// Each tree's page (tools/slim) is served from <tree>/slim-dist under http://<tree>.test/slim/.
// TREE=<name> picks the tree the capsule cells read (default cut12: the release, GM-12 and this
// patch; r1old is round 1's patch over round 11's GM-12, the falsifier); BASE=<name> the tree with
// no capsule patch (default base12: the release and GM-12). One browser per run, a new context
// per cell; each page, context and the browser closed in finally. Motion frames are read on Playwright's held page clock, one 16 ms step a
// frame, which also steps the reduced-motion fade (it runs on the dock's own frame clock).
// Cells:
//   ident     the dock with no #capsule, base against build: the dock's DOM, the computed style
//             of every element in it and every box, at rest and on every frame of an expand and
//             a fold, with motion allowed and under reduced motion. Equal or not, frame by frame.
//   phases    the capsule dock, centred and held at the end, motion allowed: every painted frame
//             of an expand and a fold (the page's own clock). The seam corner and the gap against
//             the scalar, the capsule's plate on its region, the dock's plate from the root's
//             leading edge and never over the capsule's plate, the run's visible end against the
//             dock's plate, and each quantity's largest one-frame step as a share of its travel.
//             PHASES_EXTRA=nocol=1 reads the dock with no #collapsed.
//   rm        reduced motion, centred and end: an expand and a fold on the held clock. Every
//             frame: the root's shadow, each copy (kind, box, strength, shadow), the plates'
//             strength. Then the same two changes again with a capture each frame of a band of
//             the capsule's open plate clear of its seats (the glass: the striped page's spread
//             under it) and of a band under the open root (the cast: its mean).
//   press     the tracker's case (390, touch, collapse open, expand on press): a tap on the
//             theme, then the song; at 1440 with a mouse (expand on hover): the pointer resting on
//             the folded capsule, a hover-open, a press on the theme, a press in the gap, a leave.
//   keys      Tab, the arrows, Home, End and Escape, folded and open; then a hover dock, where
//             keyboard focus on a capsule seat opens it.
//   tracker   collapse=never (the tracker's dock): the split at rest, the role, a press on the
//             switch.
//   leave     a hover dock opened from the summary, a press on the switch, a leave at once.
//   pad       a folded hover dock: the pointer on the capsule's block pad and its leading edge,
//             then on the summary's.
//   inflight  a press on the switch while the expand is in flight.
//   twin      folded at rest, #capsule against a #persistent-end twin: the plate's paint.
//   stage     the demo's capsule stage, centred and held at the end: open, then folded by the
//             idle window; the capsule's travel and the open dock against its row.
//   postures  right to left and vertical: every frame of an expand and a fold, the seam corner,
//             the bodies' overlap and the gap.
//   cap       the dock with no #capsule, base and build, its run wider than its row: the dock's
//             plate's trailing corner over a fold.
//   hold      Chromium, 390, touch: a 700 ms hold on a folded capsule seat, then a tap.
//   rims      the open pair at rest: the gap captured with the root's shadow and without it.
//   zoom      the open pair's seam and gap at 4x, kept as a PNG.
//   reverse   an expand folded back mid-flight: the seam's corner on every painted frame.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "phases", widthArg = "390,1440", schemeArg = "light,dark"] = process.argv.slice(2);
const cells = cellArg.split(",");
const widths = widthArg.split(",").map(Number);
const schemes = schemeArg.split(",");
const TREE = process.env.TREE ?? "cut12";
const BASE = process.env.BASE ?? "base12";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function open(browser, tree, query, { width = 1440, rm = "no-preference", scheme = "light", touch = false, dpr = 2 } = {}) {
    const ctx = await browser.newContext({
        viewport: { width, height: width < 600 ? 844 : 900 },
        deviceScaleFactor: dpr,
        reducedMotion: rm,
        colorScheme: scheme,
        hasTouch: touch,
        isMobile: touch && engine === "chromium",
    });
    await route(ctx, tree);
    const page = await ctx.newPage();
    await page.goto(`http://${tree}.test/slim/?${query}${scheme === "dark" ? "&scheme=dark" : ""}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) throw new Error(err);
    return { ctx, page };
}

/** Run one cell in its own context; the page and the context are closed in finally. */
async function cell(out, key, browser, tree, query, opts, body) {
    let ctx, page;
    try {
        ({ ctx, page } = await open(browser, tree, query, opts));
        out[key] = await body(page);
    } catch (e) {
        out[key] = { error: String(e).slice(0, 400) };
    } finally {
        await page?.close().catch(() => {});
        await ctx?.close().catch(() => {});
    }
    console.log(key, JSON.stringify(out[key]).slice(0, 900));
}

// A small PNG reader (8-bit RGB/RGBA, not interlaced): the luminance mean and spread of a clip.
function png(buf) {
    let i = 8, w = 0, h = 0, ct = 0;
    const idat = [];
    while (i < buf.length) {
        const len = buf.readUInt32BE(i);
        const type = buf.toString("ascii", i + 4, i + 8);
        const data = buf.subarray(i + 8, i + 8 + len);
        if (type === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
        if (type === "IDAT") idat.push(data);
        i += 12 + len;
    }
    const bpp = ct === 6 ? 4 : 3;
    const raw = inflateSync(Buffer.concat(idat));
    const out = Buffer.alloc(w * h * bpp);
    const stride = w * bpp;
    for (let y = 0; y < h; y++) {
        const f = raw[y * (stride + 1)];
        const row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
        for (let x = 0; x < stride; x++) {
            const a = x >= bpp ? out[y * stride + x - bpp] : 0;
            const b = y > 0 ? out[(y - 1) * stride + x] : 0;
            const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0;
            let v = row[x];
            if (f === 1) v += a;
            else if (f === 2) v += b;
            else if (f === 3) v += (a + b) >> 1;
            else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
            out[y * stride + x] = v & 255;
        }
    }
    let n = 0, s = 0, s2 = 0;
    for (let p = 0; p < w * h; p++) {
        const L = 0.2126 * out[p * bpp] + 0.7152 * out[p * bpp + 1] + 0.0722 * out[p * bpp + 2];
        n++; s += L; s2 += L * L;
    }
    const mean = s / n;
    return { mean: +mean.toFixed(2), sd: +Math.sqrt(Math.max(0, s2 / n - mean * mean)).toFixed(2) };
}

async function held(page) {
    await page.clock.install({ time: new Date("2026-12-04T12:00:00.000Z") });
    await page.clock.pauseAt(new Date("2026-12-04T12:00:01.000Z"));
    await sleep(60);
    return async () => {
        await page.clock.runFor(16);
        await sleep(30);
    };
}

// ── ident ──────────────────────────────────────────────────────────────────────────────
const PROPS = [
    "display", "visibility", "opacity", "position", "top", "right", "bottom", "left", "width", "height",
    "margin-top", "margin-right", "margin-bottom", "margin-left", "padding-top", "padding-right", "padding-bottom", "padding-left",
    "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
    "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
    "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
    "background-color", "backdrop-filter", "box-shadow", "transform", "scale", "translate", "transform-origin", "clip-path",
    "overflow-x", "overflow-y", "z-index", "filter", "color", "gap", "justify-content", "align-items", "pointer-events",
    "animation-name", "will-change", "cursor",
    "--dock-morph-t", "--dock-expand-t", "--dock-size-scale", "--dock-morph-origin", "--dock-region-shift", "--dock-pane-shift",
];
const SNAP = `(props) => {
    const root = document.querySelector('.glass-dock');
    const all = [root, ...root.querySelectorAll('*')];
    const parts = [root.outerHTML];
    for (const el of all) {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        parts.push(props.map((p) => cs.getPropertyValue(p)).join('|') + '#' + [r.left, r.top, r.width, r.height].map((v) => v.toFixed(2)).join(','));
    }
    return { s: parts.join('\\n'), t: root.style.getPropertyValue('--dock-morph-t'), m: root.hasAttribute('data-morphing'), copies: root.querySelectorAll('[data-copy]').length };
}`;

async function identRun(browser, tree, opts) {
    const { ctx, page } = await open(browser, tree, process.env.IDENT_Q ?? "cap=0&collapse=closed", opts);
    try {
        // The same normalisation on both trees: CSS transitions run on the engine's own
        // clock, which no script can hold, so they are made instant; the page's script clock
        // is installed and paused, and every frame is one 16 ms step of it.
        await page.addStyleTag({ content: "*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }" });
        await sleep(400);
        await page.clock.install({ time: new Date("2026-12-04T12:00:00.000Z") });
        await page.clock.pauseAt(new Date("2026-12-04T12:00:01.000Z"));
        await sleep(50);
        const frames = [];
        const snap = async (label) => {
            const r = await page.evaluate(([f, p]) => (0, eval)(f)(p), [SNAP, PROPS]);
            frames.push({ label, ...r });
        };
        const step = async () => {
            await page.clock.runFor(16);
            await sleep(24);
        };
        await snap("rest-folded");
        await page.evaluate(() => window.__dock.expand());
        for (let i = 0; i < 40; i++) {
            await step();
            await snap(`expand-${i}`);
        }
        await page.evaluate(() => window.__dock.collapse());
        for (let i = 0; i < 40; i++) {
            await step();
            await snap(`fold-${i}`);
        }
        return frames;
    } finally {
        await page.close().catch(() => {});
        await ctx.close().catch(() => {});
    }
}

function firstDiff(a, b) {
    const la = a.split("\n"), lb = b.split("\n");
    for (let i = 0; i < Math.max(la.length, lb.length); i++) {
        if (la[i] !== lb[i]) return { line: i, base: (la[i] ?? "").slice(0, 600), build: (lb[i] ?? "").slice(0, 600) };
    }
    return null;
}

async function ident(browser, out) {
    for (const width of widths) for (const scheme of schemes) for (const rm of ["no-preference", "reduce"]) {
        const key = `ident ${BASE}/${TREE} ${process.env.IDENT_Q ?? "cap=0&collapse=closed"} ${width} ${scheme} ${rm}`;
        try {
            const base = await identRun(browser, BASE, { width, scheme, rm });
            const build = await identRun(browser, TREE, { width, scheme, rm });
            const n = Math.min(base.length, build.length);
            let differing = 0, first = null, morphing = 0, copyFrames = 0;
            for (let i = 0; i < n; i++) {
                if (base[i].m) morphing++;
                if (base[i].copies) copyFrames++;
                if (base[i].s !== build[i].s || base[i].t !== build[i].t) {
                    differing++;
                    if (!first) first = { frame: base[i].label, ...firstDiff(base[i].s, build[i].s), tBase: base[i].t, tBuild: build[i].t };
                }
            }
            const distinct = new Set(base.map((f) => f.s)).size;
            out[key] = { frames: n, distinctFrames: distinct, morphingFrames: morphing, fadeFrames: copyFrames, differing, first };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 300));
    }
}

// ── phases ─────────────────────────────────────────────────────────────────────────────
const SAMPLER = `(src) => {
    const read = Function('return (' + src + ')')();
    const S = (window.__S = { rows: [], marks: [], on: true, t0: performance.now() });
    S.mark = (n) => S.marks.push({ n, t: +(performance.now() - S.t0).toFixed(1), i: S.rows.length });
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

const GEOM = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const region = root.querySelector('.dock-capsule');
    const run = root.querySelector('.dock-run');
    const row = document.querySelector('[data-testid=row]');
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom].map((v) => +v.toFixed(2)); };
    const mcs = getComputedStyle(main), ccs = getComputedStyle(cp), rcs = getComputedStyle(run);
    const alpha = (c) => { const m = /rgba?\\(([^)]*)\\)/.exec(c); if (!m) return c; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? +p[3] : 1; };
    return {
        m: root.hasAttribute('data-morphing') ? 1 : 0,
        e: root.classList.contains('expanded') ? 1 : 0,
        mt: root.style.getPropertyValue('--dock-morph-t'),
        corner: root.style.getPropertyValue('--dock-capsule-corner'),
        root: R(root), row: R(row), main: R(main), cp: R(cp), region: R(region), run: R(run),
        cpVis: ccs.visibility, cpOp: +ccs.opacity,
        mainTR: mcs.borderTopRightRadius, mainTL: mcs.borderTopLeftRadius, cpTL: ccs.borderTopLeftRadius, cpTR: ccs.borderTopRightRadius,
        mainEdgeA: alpha(mcs.borderRightColor), cpEdgeA: alpha(ccs.borderLeftColor),
        clip: rcs.clipPath, runOp: Math.max(+rcs.opacity, 0),
        anim: mcs.animationName, fits: root.hasAttribute('data-run-fits') ? 1 : 0, c: root.classList.contains('collapsed') ? 1 : 0,
    };
}`;

const radius = (v) => {
    const p = String(v).split(" ").map(parseFloat);
    return { h: p[0], v: p.length > 1 ? p[1] : p[0] };
};
const clipRight = (c) => {
    const m = /^inset\((.*)\)$/.exec(c ?? "");
    if (!m) return 0;
    const p = m[1].split(/\s+/);
    return parseFloat(p[1] ?? p[0]) || 0;
};

function analysePhase(rows, dir, G) {
    // The frames of one morph: from the first frame flagged to the first frame after it unflagged.
    const i0 = rows.findIndex((r) => r.m === 1);
    if (i0 < 0) return { error: "no morph frame" };
    let i1 = rows.slice(i0).findIndex((r) => r.m === 0);
    i1 = i1 < 0 ? rows.length - 1 : i0 + i1;
    const before = rows[i0 - 1], after = rows[i1];
    const frames = rows.slice(i0, i1);
    const w = 0.55;
    const restOpen = dir === "expand" ? after : before;
    // The seam's corner the plate shows open at rest (an overflowing run's cut cap, or the rest).
    const seamRest = radius(restOpen.mainTR).v;
    const out = { frames: frames.length, worst: {}, steps: {}, checks: {} };
    const bad = (name, v) => { out.worst[name] = Math.max(out.worst[name] ?? 0, +v.toFixed(3)); };
    const series = { mainW: [], gap: [], capLeft: [], seamV: [], rootW: [], runVisEnd: [], mainEnd: [] };
    // The run is read only while it paints (a leaving run fades out early in a fold), so its
    // visible end is also set against the dock plate's end, which it is clipped to: the same
    // frame's step of each, and the run's step over the plate end's whole travel.
    const vis = [];
    let runOver = 0, plateOff = 0, mainStartOff = 0, seamOff = 0, gapOff = 0, cpHiddenMid = 0, bodiesOverlap = 0;
    for (const f of [before, ...frames, after]) {
        const mt = parseFloat(f.mt);
        const T = f.m ? (f.e ? mt : 1 - mt) : f.e ? 1 : 0;
        const neck = Math.min(1, Math.max(0, T / w));
        const part = Math.min(1, Math.max(0, 1 - (1 - T) / w));
        const gap = f.cp[0] - f.main[1];
        const seamV = radius(f.mainTR).v;
        const split = f.m || f.e;
        series.rootW.push(f.root[1] - f.root[0]);
        series.capLeft.push(f.region[0]);
        if (split) {
            const mainW = f.main[1] - f.main[0];
            series.mainW.push(mainW);
            series.gap.push(gap);
            series.seamV.push(seamV);
            series.mainEnd.push(f.main[1]);
            // The two bodies never lie over each other: the dock's plate ends at or before the
            // capsule's (a plate painted at nothing has no extent to lie over).
            if (mainW > 0.5) {
                bad("bodies-overlap(px)", Math.max(0, -gap));
                if (-gap > 0.5) bodiesOverlap++;
            }
            bad("gap-vs-part(px)", Math.abs(gap - G * part));
            if (Math.abs(gap - G * part) > 0.75) gapOff++;
            bad("seam-vs-neck(px)", Math.abs(seamV - seamRest * neck));
            if (Math.abs(seamV - seamRest * neck) > 0.75) seamOff++;
            const po = Math.max(Math.abs(f.cp[0] - f.region[0]), Math.abs(f.cp[1] - f.region[1]));
            bad("capsule-plate-vs-region(px)", po);
            if (po > 0.5) plateOff++;
            const mo = Math.abs(f.main[0] - f.root[0]);
            if (mainW > 0.5) {
                bad("main-start-vs-root(px)", mo);
                if (mo > 0.5) mainStartOff++;
            }
            if (f.cpVis === "hidden") cpHiddenMid++;
            if (f.runOp > 0.001) {
                const visEnd = f.run[1] - clipRight(f.clip);
                series.runVisEnd.push(visEnd);
                vis.push({ i: series.mainEnd.length - 1, visEnd, mainEnd: f.main[1] });
                const over = visEnd - f.main[1];
                bad("run-past-main(px)", over);
                if (over > 0.5) runOver++;
            }
        }
    }
    const stepShare = (xs) => {
        if (xs.length < 2) return null;
        const travel = Math.max(...xs) - Math.min(...xs);
        let most = 0;
        for (let i = 1; i < xs.length; i++) most = Math.max(most, Math.abs(xs[i] - xs[i - 1]));
        return { travel: +travel.toFixed(2), most: +most.toFixed(2), share: travel > 1 ? +(most / travel).toFixed(3) : null };
    };
    for (const [k, xs] of Object.entries(series)) out.steps[k] = stepShare(xs);
    {
        const travel = Math.max(...series.mainEnd) - Math.min(...series.mainEnd);
        let most = 0, mainThen = 0;
        for (let j = 1; j < vis.length; j++) {
            if (vis[j].i !== vis[j - 1].i + 1) continue;
            const d = Math.abs(vis[j].visEnd - vis[j - 1].visEnd);
            if (d > most) { most = d; mainThen = Math.abs(vis[j].mainEnd - vis[j - 1].mainEnd); }
        }
        out.runVsMain = { visibleFrames: vis.length, most: +most.toFixed(2), mainStepThen: +mainThen.toFixed(2), mainEndTravel: +travel.toFixed(2), share: travel > 1 ? +(most / travel).toFixed(3) : null };
    }
    out.checks = { gapOff, seamOff, plateOff, mainStartOff, runOver, cpHiddenMid, bodiesOverlap, seamRest };
    out.seam = series.seamV.map((v) => +v.toFixed(1));
    out.corner = [...new Set(frames.map((f) => f.corner))];
    out.capsuleTravel = +(series.capLeft.at(-1) - series.capLeft[0]).toFixed(2);
    out.restFolded = dir === "expand" ? before : after;
    out.restOpen = restOpen;
    return out;
}

async function phases(browser, out) {
    const extra = process.env.PHASES_EXTRA ?? "";
    for (const width of widths) for (const scheme of schemes) for (const place of ["centred", "end"]) {
        const key = `phases ${TREE} ${width} ${scheme} ${place}${extra ? " " + extra : ""}`;
        await cell(out, key, browser, TREE, `cap=1&collapse=closed&place=${place}${extra ? "&" + extra : ""}`, { width, scheme }, async (page) => {
            const G = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.5);
            await sample(page, GEOM);
            await sleep(120);
            await mark(page, "expand");
            await page.evaluate(() => window.__dock.expand());
            await sleep(900);
            await mark(page, "fold");
            await page.evaluate(() => window.__dock.collapse());
            await sleep(900);
            const { rows, marks } = await stop(page);
            const iF = marks.find((m) => m.n === "fold").i;
            const exp = analysePhase(rows.slice(0, iF), "expand", G);
            const fold = analysePhase(rows.slice(iF - 1), "fold", G);
            const rowBox = rows[0].row;
            const folded = exp.restFolded;
            const strip = (o) => ({ ...o, restFolded: undefined, restOpen: undefined });
            return {
                G,
                expand: strip(exp),
                fold: strip(fold),
                rest: {
                    folded: { root: folded.root, region: folded.region, cpVis: folded.cpVis, main: folded.main },
                    open: { root: exp.restOpen.root, main: exp.restOpen.main, cp: exp.restOpen.cp, region: exp.restOpen.region, cpVis: exp.restOpen.cpVis, fits: exp.restOpen.fits, mainTR: exp.restOpen.mainTR },
                    row: rowBox,
                    foldedCentreOff: +((folded.root[0] + folded.root[1]) / 2 - (rowBox[0] + rowBox[1]) / 2).toFixed(2),
                    foldedEndOff: +(folded.root[1] - rowBox[1]).toFixed(2),
                },
            };
        });
    }
}

// ── rm ─────────────────────────────────────────────────────────────────────────────────
const RM_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const B = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(1)); };
    const copies = [...root.querySelectorAll('[data-copy]')].map((c) => {
        const cs = getComputedStyle(c);
        return { k: c.dataset.copy, op: +(+cs.opacity).toFixed(3), box: B(c), sh: cs.boxShadow === 'none' ? null : cs.boxShadow.slice(0, 48) };
    });
    const seats = [...root.querySelectorAll('.dock-capsule:not([data-copy]) [data-seat]')].map((s) => +getComputedStyle(s).opacity);
    return {
        e: root.classList.contains('expanded') ? 1 : 0,
        rootShadow: getComputedStyle(root).boxShadow,
        root: B(root), main: B(main), mainOp: +getComputedStyle(main).opacity,
        cp: cp ? B(cp) : null, cpOp: cp ? +getComputedStyle(cp).opacity : null, cpVis: cp ? getComputedStyle(cp).visibility : null,
        copies, seats, capInert: !!root.querySelector('.dock-capsule')?.closest('[inert]'),
    };
}`;

function rmSummary(frames) {
    // frames[0] is the rest before the change; the rest are the held clock's steps.
    const fade = frames.slice(1);
    const casts = fade.map((f) => f.copies.filter((c) => c.k === "cast"));
    const shadowed = (f) => f.rootShadow !== "none";
    let doubleCast = 0, noCast = 0, glassShadow = 0;
    for (const f of fade) {
        const castCopies = f.copies.filter((c) => c.k === "cast");
        if (f.copies.some((c) => c.k !== "cast" && c.k !== "region" && c.sh)) glassShadow++;
        if (!f.copies.length) continue;
        if (shadowed(f) && castCopies.length) doubleCast++;
        if (!shadowed(f) && !castCopies.length) noCast++;
    }
    const kinds = [...new Set(fade.flatMap((f) => f.copies.map((c) => c.k)))];
    // The shadow's strength at the old outline and at the new one, each frame: a cast copy
    // standing there, or the root's own shadow while the root stands there.
    const oldBox = frames[0].root, newBox = frames.at(-1).root;
    const near = (a, b) => Math.abs(a[0] - b[0]) < 1 && Math.abs(a[2] - b[2]) < 1;
    const strength = (f, box) => f.copies.filter((c) => c.k === "cast" && near(c.box, box)).reduce((s, c) => s + c.op, 0) + (f.rootShadow !== "none" && near(f.root, box) ? 1 : 0);
    const oldS = frames.map((f) => +strength(f, oldBox).toFixed(3));
    const newS = frames.map((f) => +strength(f, newBox).toFixed(3));
    let castStep = 0;
    for (let i = 1; i < frames.length; i++) castStep = Math.max(castStep, Math.abs(oldS[i] - oldS[i - 1]), Math.abs(newS[i] - newS[i - 1]));
    return {
        frames: fade.filter((f) => f.copies.length).length,
        kinds,
        rootShadow: [frames[0].rootShadow.slice(0, 40), ...fade.map((f) => (f.rootShadow === "none" ? 0 : 1))],
        casts: casts.map((cs) => cs.map((c) => `${c.op}@${c.box[0]}-${c.box[2]}`)),
        castOld: oldS, castNew: newS,
        castStep: +castStep.toFixed(3),
        doubleCast, noCast, glassShadow,
        seatsMin: Math.min(...fade.flatMap((f) => f.seats)),
        capInert: fade.some((f) => f.capInert),
        cp: fade.map((f) => (f.cpVis === "hidden" ? "h" : f.cpOp)),
    };
}

function seriesSummary(xs, key) {
    const vals = xs.map((x) => x[key]);
    const start = vals[0], end = vals.at(-1);
    let most = 0;
    for (let i = 1; i < vals.length; i++) most = Math.max(most, Math.abs(vals[i] - vals[i - 1]));
    const travel = Math.max(...vals) - Math.min(...vals);
    return { vals, start, end, peak: Math.max(...vals), most: +most.toFixed(2), travel: +travel.toFixed(2), share: travel > 0.5 ? +(most / travel).toFixed(3) : null };
}

async function rm(browser, out) {
    for (const width of widths) for (const scheme of schemes) for (const place of ["end", "centred"]) {
        const rx = process.env.RM_EXTRA ?? "";
        const key = `rm ${TREE} ${width} ${scheme} ${place}${rx ? " " + rx : ""}`;
        await cell(out, key, browser, TREE, `cap=1&collapse=closed&place=${place}${rx ? "&" + rx : ""}`, { width, scheme, rm: "reduce", dpr: 1 }, async (page) => {
            await sleep(300);
            const step = await held(page);
            const read = () => page.evaluate((f) => (0, eval)(f)(), RM_READ);
            const run = async (act) => {
                const frames = [await read()];
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 14; i++) {
                    await step();
                    frames.push(await read());
                }
                return frames;
            };
            const expand = await run("expand");
            const openRest = expand.at(-1);
            const fold = await run("collapse");
            // Captures: the band of the capsule's open plate clear of its seats, and a band under
            // the open root, each frame of the same two changes again.
            const cp = openRest.cp, root = openRest.root;
            const band = { x: cp[0] + 30, y: cp[1] + 1, width: Math.max(4, cp[2] - cp[0] - 60), height: 6 };
            const under = { x: root[0] + 12, y: root[3] + 3, width: Math.max(4, root[2] - root[0] - 24), height: 5 };
            const shots = {};
            for (const act of ["expand", "collapse"]) {
                const rows = [];
                const shot = async (f) => rows.push({ f, glass: png(await page.screenshot({ clip: band, animations: "allow" })), cast: png(await page.screenshot({ clip: under, animations: "allow" })) });
                await shot(-1);
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 12; i++) {
                    await step();
                    await shot(i);
                }
                shots[act] = {
                    glassSd: seriesSummary(rows.map((r) => r.glass), "sd"),
                    castMean: seriesSummary(rows.map((r) => r.cast), "mean"),
                };
            }
            return { expand: rmSummary(expand), fold: rmSummary(fold), band, under, shots, openRest: { root, cp, main: openRest.main } };
        });
    }
}

// ── press ──────────────────────────────────────────────────────────────────────────────
const BOXES = `() => {
    const root = document.querySelector('.glass-dock');
    const region = root.querySelector('.dock-capsule');
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom].map((v) => +v.toFixed(1)); };
    return { root: R(root), region: R(region), e: root.classList.contains('expanded') ? 1 : 0, m: root.hasAttribute('data-morphing') ? 1 : 0, dark: document.documentElement.classList.contains('dark') ? 1 : 0 };
}`;
function still(rows, from, to) {
    const rs = rows.filter((r) => r.t >= from && r.t < to);
    if (!rs.length) return { frames: 0 };
    const first = rs[0];
    let moved = 0, morph = 0, folded = 0;
    for (const r of rs) {
        const d = Math.max(...r.root.map((v, i) => Math.abs(v - first.root[i])), ...r.region.map((v, i) => Math.abs(v - first.region[i])));
        moved = Math.max(moved, d);
        if (r.m) morph++;
        if (!r.e) folded++;
    }
    return { frames: rs.length, movedPx: +moved.toFixed(2), morphFrames: morph, foldedFrames: folded, dark: [first.dark, rs.at(-1).dark] };
}

async function press(browser, out) {
    for (const scheme of schemes) {
        await cell(out, `press 390 touch open/press ${scheme}`, browser, TREE, "cap=1&collapse=open&on=press", { width: 390, touch: true, scheme }, async (page) => {
            await sample(page, BOXES);
            await sleep(1200);
            const t1 = await page.evaluate(() => performance.now() - window.__S.t0);
            await page.tap("[data-seat=theme]");
            await sleep(1000);
            const t2 = await page.evaluate(() => performance.now() - window.__S.t0);
            await page.tap("[data-seat=song]");
            await sleep(1000);
            const { rows } = await stop(page);
            return { before: rows.find((r) => r.t >= t1 - 40), theme: still(rows, t1 - 40, t2), song: still(rows, t2, Infinity) };
        });
        await cell(out, `press 1440 mouse closed/hover ${scheme}`, browser, TREE, "cap=1&collapse=closed&on=hover", { width: 1440, scheme }, async (page) => {
            await sample(page, BOXES);
            const at = async (sel) => {
                const b = await page.locator(sel).boundingBox();
                return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
            };
            const T = () => page.evaluate(() => performance.now() - window.__S.t0);
            await page.mouse.move(10, 10);
            await sleep(200);
            const th = await at("[data-seat=theme]");
            const tRest = await T();
            await page.mouse.move(th.x, th.y, { steps: 6 });
            await sleep(1500);
            const tSummary = await T();
            const sm = await at(".dock-layer--summary");
            await page.mouse.move(sm.x, sm.y, { steps: 6 });
            await sleep(1500);
            const th2 = await at("[data-seat=theme]");
            await page.mouse.move(th2.x, th2.y, { steps: 6 });
            await sleep(300);
            const tPress = await T();
            await page.mouse.down();
            await page.mouse.up();
            await sleep(900);
            const gap = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const main = root.querySelector(":scope > .dock-plate").getBoundingClientRect();
                const cp = root.querySelector(".dock-capsule-plate").getBoundingClientRect();
                return { x: (main.right + cp.left) / 2, y: (cp.top + cp.bottom) / 2, hit: document.elementFromPoint((main.right + cp.left) / 2, (cp.top + cp.bottom) / 2)?.className ?? null };
            });
            const tGap = await T();
            await page.mouse.move(gap.x, gap.y, { steps: 3 });
            await page.mouse.down();
            await page.mouse.up();
            await sleep(900);
            const tLeave = await T();
            await page.mouse.move(th2.x, 40, { steps: 6 });
            await sleep(1500);
            const tEnd = await T();
            const { rows } = await stop(page);
            const at0 = (t) => rows.find((r) => r.t >= t) ?? rows.at(-1);
            return {
                restOnCapsuleFolded: still(rows, tRest, tSummary),
                summaryHoverOpened: at0(tSummary + 1450).e === 1,
                themePress: still(rows, tPress, tGap),
                gapHit: gap.hit,
                gapPress: still(rows, tGap, tLeave),
                leaveAfterPress: still(rows, tLeave, tEnd),
            };
        });
    }
}

// ── keys ───────────────────────────────────────────────────────────────────────────────
async function keys(browser, out) {
    const focusOf = (page) => page.evaluate(() => {
        const a = document.activeElement;
        return a?.dataset?.seat ?? (a?.classList?.contains("dock-layer--summary") ? "summary" : a?.tagName ?? null);
    });
    const posture = (page) => page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "open" : "folded"));
    const stops = (page) => page.evaluate(() => [...document.querySelectorAll("[data-seat]")].filter((s) => s.getAttribute("tabindex") === "0" && !s.closest("[inert]")).map((s) => s.dataset.seat));
    await cell(out, "keys 1440 press", browser, TREE, "cap=1&collapse=closed&on=press", { width: 1440 }, async (page) => {
        const log = [];
        const press = async (k) => {
            await page.keyboard.press(k);
            await sleep(450);
            log.push({ key: k, focus: await focusOf(page), posture: await posture(page) });
        };
        log.push({ folded: true, stops: await stops(page) });
        await press("Tab");
        await press("Tab");
        await press("Tab");
        await press("Shift+Tab");
        await press("Shift+Tab");
        await press("Enter");
        log.push({ open: true, stops: await stops(page) });
        await press("Tab");
        await press("Shift+Tab");
        for (let i = 0; i < 8; i++) await press("ArrowRight");
        await press("ArrowLeft");
        await press("Home");
        await press("End");
        await press("Escape");
        log.push({ after: true, stops: await stops(page) });
        await press("Tab");
        await press("Shift+Tab");
        const role = await page.evaluate(() => {
            const root = document.querySelector(".glass-dock");
            return { role: root.getAttribute("role"), label: root.getAttribute("aria-label"), runRole: root.querySelector(".dock-run")?.getAttribute("role") ?? null };
        });
        return { log, role };
    });
    // Keyboard focus on a capsule seat of a hover dock opens it (DESIGN 4.3), and the seat
    // keeps focus as its body parts from the dock.
    // Shift+Tab from the page's start reaches the pair's stop from behind: folded, a capsule seat.
    await cell(out, "keys 1440 hover focus", browser, TREE, "cap=1&collapse=closed&on=hover", { width: 1440 }, async (page) => {
        await page.mouse.move(5, 5);
        const log = [{ folded: true, stops: await stops(page), posture: await posture(page) }];
        await page.keyboard.press("Shift+Tab");
        log.push({ key: "Shift+Tab", at: 0, focus: await focusOf(page), posture: await posture(page) });
        await sleep(900);
        log.push({ key: "Shift+Tab", at: 900, focus: await focusOf(page), posture: await posture(page) });
        await page.keyboard.press("ArrowLeft");
        await sleep(300);
        log.push({ key: "ArrowLeft", focus: await focusOf(page), posture: await posture(page) });
        return log;
    });
}

// ── the critic's cells, round 1, read here on the build ────────────────────────────────
async function tracker(browser, out) {
    for (const [width, touch] of [[390, true], [1440, false]]) for (const scheme of schemes) {
        await cell(out, `tracker ${width} ${scheme}`, browser, TREE, "cap=1&collapse=never&on=hover", { width, touch, scheme }, async (page) => {
            await sleep(800);
            const rest = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const run = root.querySelector(".dock-run");
                const main = root.querySelector(":scope > .dock-plate").getBoundingClientRect();
                const cp = root.querySelector(".dock-capsule-plate").getBoundingClientRect();
                return { role: root.getAttribute("role"), runRole: run.getAttribute("role"), K: root.style.getPropertyValue("--dock-capsule-px"), gap: +(cp.left - main.right).toFixed(2), cpVis: getComputedStyle(root.querySelector(".dock-capsule-plate")).visibility };
            });
            const th = await page.locator("[data-seat=theme]").boundingBox();
            await page.evaluate(() => {
                window.__rows = [];
                const tick = () => {
                    const root = document.querySelector(".glass-dock");
                    const cp = root.querySelector(".dock-capsule-plate").getBoundingClientRect();
                    const b = root.getBoundingClientRect();
                    window.__rows.push([b.left, b.width, cp.left, cp.width, root.className.includes("collapsed") ? 1 : 0, document.documentElement.classList.contains("dark") ? 1 : 0]);
                    if (window.__rows.length < 150) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
            if (touch) await page.tap("[data-seat=theme]");
            else await page.mouse.click(th.x + th.width / 2, th.y + th.height / 2);
            await sleep(1300);
            const rows = await page.evaluate(() => window.__rows);
            const moved = Math.max(...rows.map((r) => Math.max(Math.abs(r[0] - rows[0][0]), Math.abs(r[1] - rows[0][1]), Math.abs(r[2] - rows[0][2]), Math.abs(r[3] - rows[0][3]))));
            return { rest, press: { frames: rows.length, movedPx: +moved.toFixed(2), folded: rows.some((r) => r[4]), dark: [rows[0][5], rows.at(-1)[5]] } };
        });
    }
}

async function leave(browser, out) {
    await cell(out, "leave 1440", browser, TREE, "cap=1&collapse=closed&on=hover", { width: 1440 }, async (page) => {
        await page.mouse.move(10, 10);
        await sleep(200);
        const sm = await page.locator(".dock-layer--summary").boundingBox();
        await page.mouse.move(sm.x + sm.width / 2, sm.y + sm.height / 2, { steps: 6 });
        await sleep(1500);
        const opened = await page.evaluate(() => document.querySelector(".glass-dock").classList.contains("expanded"));
        const th = await page.locator("[data-seat=theme]").boundingBox();
        await page.mouse.move(th.x + th.width / 2, th.y + th.height / 2, { steps: 6 });
        await sleep(300);
        await page.mouse.down();
        await page.mouse.up();
        await sleep(150);
        await page.mouse.move(th.x + th.width / 2, 40, { steps: 4 });
        const seen = [];
        for (let i = 0; i < 15; i++) {
            await sleep(100);
            seen.push(await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("collapsed") ? 0 : 1)));
        }
        return { opened, openAfterLeave: seen };
    });
}

async function pad(browser, out) {
    await cell(out, "pad 1440", browser, TREE, "cap=1&collapse=closed&on=hover", { width: 1440 }, async (page) => {
        await page.mouse.move(10, 10);
        await sleep(200);
        const g = await page.evaluate(() => {
            const root = document.querySelector(".glass-dock").getBoundingClientRect();
            const reg = document.querySelector(".dock-capsule").getBoundingClientRect();
            const sm = document.querySelector(".dock-layer--summary").getBoundingClientRect();
            return { top: root.top, regionX: reg.left + reg.width / 2, sumX: sm.left + sm.width / 2, edgeX: reg.left + 3 };
        });
        const at = async (x, y) => {
            await page.mouse.move(x, y, { steps: 5 });
            await sleep(1300);
            return page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("collapsed") ? 0 : 1));
        };
        return { openOnCapsulePad: await at(g.regionX, g.top + 2), openOnCapsuleLeadingEdge: await at(g.edgeX, g.top + 2), openOnSummaryPad: await at(g.sumX, g.top + 2) };
    });
}

async function inflight(browser, out) {
    await cell(out, "inflight 1440", browser, TREE, "cap=1&collapse=closed&on=hover", { width: 1440 }, async (page) => {
        await page.mouse.move(10, 10);
        await sleep(200);
        const sm = await page.locator(".dock-layer--summary").boundingBox();
        await page.mouse.move(sm.x + sm.width / 2, sm.y + sm.height / 2, { steps: 4 });
        await page.waitForFunction(() => document.querySelector(".glass-dock").hasAttribute("data-morphing"), null, { timeout: 4000 });
        const th = await page.locator("[data-seat=theme]").boundingBox();
        await page.mouse.move(th.x + th.width / 2, th.y + th.height / 2);
        await page.mouse.down();
        await page.mouse.up();
        const seen = [];
        for (let i = 0; i < 15; i++) {
            await sleep(100);
            seen.push(await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("collapsed") ? 0 : 1)));
        }
        return { open: seen, dark: await page.evaluate(() => document.documentElement.classList.contains("dark")) };
    });
}

async function twin(browser, out) {
    for (const width of widths) for (const scheme of schemes) {
        const read = {};
        for (const q of ["cap=1", "pe=1"]) {
            const k = `twin ${width} ${scheme} ${q}`;
            await cell(read, k, browser, TREE, `${q}&collapse=closed`, { width, scheme }, async (page) => {
                await sleep(500);
                return page.evaluate(() => {
                    const root = document.querySelector(".glass-dock");
                    const main = root.querySelector(":scope > .dock-plate");
                    const m = getComputedStyle(main);
                    const r = main.getBoundingClientRect(), b = root.getBoundingClientRect();
                    const cp = root.querySelector(".dock-capsule-plate");
                    const props = ["backgroundColor", "backdropFilter", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius", "opacity", "clipPath", "scale", "animationName"];
                    return {
                        plate: Object.fromEntries(props.map((p) => [p, m[p]])),
                        plateBox: [r.left - b.left, r.top - b.top, r.width, r.height].map((v) => +v.toFixed(2)),
                        rootBox: [b.width, b.height].map((v) => +v.toFixed(2)),
                        rootShadow: getComputedStyle(root).boxShadow,
                        cpVis: cp ? getComputedStyle(cp).visibility : null,
                    };
                });
            });
        }
        const a = read[`twin ${width} ${scheme} cap=1`], b = read[`twin ${width} ${scheme} pe=1`];
        const differ = Object.keys(a.plate ?? {}).filter((k) => a.plate[k] !== b.plate?.[k]).map((k) => [k, a.plate[k], b.plate?.[k]]);
        out[`twin ${width} ${scheme}`] = { differ, cap: a.plateBox, pe: b.plateBox, rootCap: a.rootBox, rootPe: b.rootBox, cpVis: a.cpVis, shadowEq: a.rootShadow === b.rootShadow };
        console.log(`twin ${width} ${scheme}`, JSON.stringify(out[`twin ${width} ${scheme}`]));
    }
}

async function stage(browser, out) {
    for (const width of widths) for (const place of ["centred", "end"]) {
        await cell(out, `stage ${width} ${place}`, browser, TREE, `stage=${place}`, { width }, async (page) => {
            await sleep(600);
            const read = () => page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const reg = root?.querySelector(".dock-capsule")?.getBoundingClientRect();
                const row = root?.parentElement?.getBoundingClientRect();
                const run = root?.querySelector(".dock-run");
                const b = root?.getBoundingClientRect();
                return {
                    docks: document.querySelectorAll(".glass-dock").length, capsule: root?.hasAttribute("data-capsule"), role: root?.getAttribute("role"), label: root?.getAttribute("aria-label"),
                    cls: root?.className, root: b && [+b.left.toFixed(1), +b.width.toFixed(1)], row: row && [+row.left.toFixed(1), +row.width.toFixed(1)],
                    region: reg && [+reg.left.toFixed(1), +reg.width.toFixed(1)], runScrolls: run ? run.scrollWidth > run.clientWidth + 1 : null, fits: root?.hasAttribute("data-run-fits"),
                };
            });
            const opened = await read();
            await page.mouse.move(5, 5);
            await sleep(7500);
            const folded = await read();
            return { open: opened, folded, capsuleTravel: opened.region && folded.region ? +(opened.region[0] - folded.region[0]).toFixed(1) : null };
        });
    }
}

async function postures(browser, out) {
    for (const [name, q] of [["rtl", "cap=1&rtl=1&collapse=closed"], ["vertical", "cap=1&orient=vertical&collapse=closed"], ["rtl 390", "cap=1&rtl=1&collapse=closed"]]) {
        const width = name.endsWith("390") ? 390 : 1440;
        await cell(out, `postures ${TREE} ${name}`, browser, TREE, q, { width }, async (page) => {
            await sleep(400);
            const geo = () => page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const main = root.querySelector(":scope > .dock-plate:not([data-copy])");
                const cp = root.querySelector(".dock-capsule-plate:not([data-copy])");
                const b = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(1)); };
                const m = getComputedStyle(main);
                const vertical = root.classList.contains("vertical");
                const rtl = getComputedStyle(root).direction === "rtl";
                const mb = b(main), cb = b(cp);
                // The seam: the dock's plate's trailing corner, across the axis.
                const seamProp = vertical ? m.borderBottomRightRadius : rtl ? m.borderTopLeftRadius : m.borderTopRightRadius;
                const parts = seamProp.split(" ").map(parseFloat);
                const seam = vertical ? parts[0] : (parts[1] ?? parts[0]);
                const gap = vertical ? cb[1] - mb[3] : rtl ? mb[0] - cb[2] : cb[0] - mb[2];
                const mainExtent = vertical ? mb[3] - mb[1] : mb[2] - mb[0];
                return { m: root.hasAttribute("data-morphing") ? 1 : 0, e: root.classList.contains("expanded") ? 1 : 0, seam, gap: +gap.toFixed(2), mainExtent, cpVis: getComputedStyle(cp).visibility, corner: root.style.getPropertyValue("--dock-capsule-corner") };
            });
            const step = await held(page);
            const run = async (act) => {
                const frames = [await geo()];
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 36; i++) { await step(); frames.push(await geo()); }
                return frames;
            };
            const sum = (fs) => {
                const split = fs.filter((f) => f.m || f.e);
                const seams = split.map((f) => f.seam);
                let most = 0;
                for (let i = 1; i < seams.length; i++) most = Math.max(most, Math.abs(seams[i] - seams[i - 1]));
                const travel = Math.max(...seams) - Math.min(...seams);
                return { seams: seams.map((v) => +v.toFixed(1)), seamStepShare: travel > 1 ? +(most / travel).toFixed(3) : null, worstOverlap: +Math.max(0, ...split.filter((f) => f.mainExtent > 0.5).map((f) => -f.gap)).toFixed(2), corner: [...new Set(fs.map((f) => f.corner))] };
            };
            const expand = await run("expand");
            const fold = await run("collapse");
            return { expand: sum(expand), fold: sum(fold) };
        });
    }
}

// ── cap ────────────────────────────────────────────────────────────────────────────────
const CORNER = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cs = getComputedStyle(main);
    return { m: root.hasAttribute('data-morphing') ? 1 : 0, e: root.classList.contains('expanded') ? 1 : 0, tr: parseFloat(cs.borderTopRightRadius.split(' ').at(-1)), anim: cs.animationName };
}`;
async function cap(browser, out) {
    for (const [width, place] of [[390, "centred"]]) for (const tree of [BASE, TREE]) {
        await cell(out, `cap ${width} ${place} ${tree}`, browser, tree, `cap=0&collapse=closed&place=${place}`, { width }, async (page) => {
            await sample(page, CORNER);
            await sleep(120);
            await page.evaluate(() => window.__dock.expand());
            await sleep(900);
            await mark(page, "fold");
            await page.evaluate(() => window.__dock.collapse());
            await sleep(900);
            const { rows, marks } = await stop(page);
            const iF = marks.find((m) => m.n === "fold").i;
            const fold = rows.slice(iF - 1).filter((r, i, a) => i === 0 || r.m || a[i - 1].m);
            let most = 0, at = -1;
            for (let i = 1; i < fold.length; i++) {
                const d = Math.abs(fold[i].tr - fold[i - 1].tr);
                if (d > most) { most = d; at = i; }
            }
            return { openCorner: fold[0].tr, foldCorners: fold.map((r) => +r.tr.toFixed(2)), mostStep: +most.toFixed(2), atFrame: at };
        });
    }
}

// ── hold ───────────────────────────────────────────────────────────────────────────────
// A touch held still for 700 ms on a folded capsule seat, then lifted (Chromium only: the
// touch is dispatched over CDP, which WebKit has not). Against it, a tap on the same seat.
async function hold(browser, out) {
    if (engine !== "chromium") return;
    for (const scheme of schemes) {
        await cell(out, `hold 390 ${scheme}`, browser, TREE, "cap=1&collapse=closed&on=press", { width: 390, touch: true, scheme }, async (page) => {
            await sleep(500);
            const cdp = await page.context().newCDPSession(page);
            const state = () => page.evaluate(() => ({ open: document.querySelector(".glass-dock").classList.contains("expanded") ? 1 : 0, dark: document.documentElement.classList.contains("dark") ? 1 : 0 }));
            const b = await page.locator("[data-seat=theme]").boundingBox();
            const p = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
            const before = await state();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [p] });
            await sleep(700);
            const held = await state();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(900);
            const released = await state();
            await page.evaluate(() => window.__dock.collapse());
            await sleep(900);
            const refolded = await state();
            await page.touchscreen.tap(p.x, p.y);
            await sleep(900);
            const tapped = await state();
            await cdp.detach().catch(() => {});
            return { before, held, released, refolded, tapped };
        });
    }
}

// ── rims ───────────────────────────────────────────────────────────────────────────────
// The open capsule dock at rest: a capture of the gap (the root's box between the two bodies)
// with the root's own shadow as it computes, and again with it set to none. Equal captures:
// nothing of the root's shadow paints in the gap. The open dock's capture is kept as a PNG.
async function rims(browser, out) {
    const dir = dirname(outPath ?? join(HERE, "x"));
    for (const width of widths) for (const scheme of schemes) {
        await cell(out, `rims ${TREE} ${width} ${scheme}`, browser, TREE, "cap=1&collapse=open&on=press", { width, scheme, dpr: 2 }, async (page) => {
            await sleep(600);
            const g = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const main = root.querySelector(":scope > .dock-plate").getBoundingClientRect();
                const cp = root.querySelector(".dock-capsule-plate").getBoundingClientRect();
                const r = root.getBoundingClientRect();
                // The gap to whole device pixels inside the root's box, so no row of the outer
                // cast beyond the box is in the capture.
                const d = devicePixelRatio;
                const snap = (x0, y0, x1, y1) => {
                    const [l, t, rr, b] = [Math.ceil(x0 * d) / d, Math.ceil(y0 * d) / d, Math.floor(x1 * d) / d, Math.floor(y1 * d) / d];
                    return { x: l, y: t, width: rr - l, height: b - t };
                };
                return { open: root.classList.contains("expanded"), shadow: getComputedStyle(root).boxShadow, gap: snap(main.right, r.top, cp.left, r.bottom), root: { x: r.left - 24, y: r.top - 24, width: r.width + 48, height: r.height + 48 } };
            });
            const a = await page.screenshot({ clip: g.gap });
            const whole = await page.screenshot({ clip: g.root });
            writeFileSync(join(dir, `${engine}-open-${width}-${scheme}.png`), whole);
            await page.evaluate(() => document.querySelector(".glass-dock").style.setProperty("box-shadow", "none", "important"));
            await sleep(200);
            const b = await page.screenshot({ clip: g.gap });
            // The falsifier: the shadow the root computes without the capsule's rule (its two
            // inset rims and the cast), set on the open pair. A capture that shows rims differs.
            const full = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                root.style.removeProperty("box-shadow");
                root.removeAttribute("data-capsule");
                const shadow = getComputedStyle(root).boxShadow;
                root.setAttribute("data-capsule", "");
                root.style.setProperty("box-shadow", shadow, "important");
                return shadow;
            });
            await sleep(200);
            const c = await page.screenshot({ clip: g.gap });
            return { open: g.open, shadow: g.shadow, gap: g.gap, sameBytes: a.equals(b), withShadow: png(a), without: png(b), fullShadow: full, fullDiffers: !a.equals(c), withFull: png(c) };
        });
    }
}

// ── reverse ────────────────────────────────────────────────────────────────────────────
// An expand folded back mid-flight, at a scalar of about 0.3 (inside the neck) and 0.7 (past
// it): the seam's corner on every painted frame, its largest one-frame step against the
// rest corner, and the corner the fold wrote.
async function reverse(browser, out) {
    for (const width of widths) for (const place of ["centred", "end"]) for (const at of [0.3, 0.7]) {
        await cell(out, `reverse ${TREE} ${width} ${place} ${at}`, browser, TREE, `cap=1&collapse=closed&place=${place}`, { width }, async (page) => {
            await sample(page, GEOM);
            await sleep(120);
            await page.evaluate(() => window.__dock.expand());
            await page.waitForFunction((x) => parseFloat(document.querySelector(".glass-dock").style.getPropertyValue("--dock-morph-t")) >= x, at, { timeout: 4000, polling: "raf" });
            await page.evaluate(() => window.__dock.collapse());
            await sleep(1000);
            const { rows } = await stop(page);
            const split = rows.filter((r) => r.m || r.e);
            const seams = split.map((r) => radius(r.mainTR).v);
            const rest = Math.max(...seams);
            let most = 0;
            for (let i = 1; i < seams.length; i++) most = Math.max(most, Math.abs(seams[i] - seams[i - 1]));
            return { frames: split.length, seams: seams.map((v) => +v.toFixed(1)), restOrPeak: rest, most: +most.toFixed(2), corner: [...new Set(split.map((r) => r.corner))], overlap: +Math.max(0, ...split.filter((r) => r.main[1] - r.main[0] > 0.5).map((r) => r.main[1] - r.cp[0])).toFixed(2) };
        });
    }
}

// ── zoom ───────────────────────────────────────────────────────────────────────────────
// The open pair's seam and gap at 4x, kept as a PNG for the eye.
async function zoom(browser, out) {
    const dir = dirname(outPath ?? join(HERE, "x"));
    for (const scheme of schemes) {
        await cell(out, `zoom ${TREE} 1440 ${scheme}`, browser, TREE, "cap=1&collapse=open&on=press", { width: 1440, scheme, dpr: 4 }, async (page) => {
            await sleep(600);
            const clip = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock").getBoundingClientRect();
                const main = document.querySelector(".glass-dock > .dock-plate").getBoundingClientRect();
                const cp = document.querySelector(".dock-capsule-plate").getBoundingClientRect();
                return { x: main.right - 90, y: root.top - 14, width: cp.left - main.right + 140, height: root.height + 28 };
            });
            writeFileSync(join(dir, `${engine}-gap-zoom-${scheme}.png`), await page.screenshot({ clip }));
            return clip;
        });
    }
}


// ── idle (critic) ──────────────────────────────────────────────────────────────────────
// A hover dock opened from the summary, a press on the switch, the pointer leaving at once:
// the dock is read every 250 ms for 8 s after the leave. It should hold open through the
// idle window (6000 ms) and fold after it, never at once and never not at all.
async function idle(browser, out) {
    for (const scheme of schemes) {
        await cell(out, `idle 1440 ${scheme}`, browser, TREE, "cap=1&collapse=closed&on=hover", { width: 1440, scheme }, async (page) => {
            await page.mouse.move(10, 10);
            await sleep(200);
            const sm = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.move(sm.x + sm.width / 2, sm.y + sm.height / 2, { steps: 6 });
            await sleep(1500);
            const opened = await page.evaluate(() => document.querySelector(".glass-dock").classList.contains("expanded"));
            const th = await page.locator("[data-seat=theme]").boundingBox();
            await page.mouse.move(th.x + th.width / 2, th.y + th.height / 2, { steps: 6 });
            await sleep(300);
            await page.mouse.down();
            await page.mouse.up();
            await sleep(100);
            const focused = await page.evaluate(() => document.activeElement?.dataset?.seat ?? document.activeElement?.tagName ?? null);
            await page.mouse.move(th.x + th.width / 2, 20, { steps: 3 });
            const t0 = Date.now();
            const seen = [];
            while (Date.now() - t0 < 8000) {
                await sleep(250);
                seen.push([Date.now() - t0, await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("collapsed") ? 0 : 1))]);
            }
            const firstFolded = seen.find(([, e]) => e === 0)?.[0] ?? null;
            return { opened, focused, firstFoldedMs: firstFolded, openAt5500: seen.filter(([t]) => t <= 5500).every(([, e]) => e === 1), foldedAt7500: seen.at(-1)[1] === 0 };
        });
    }
}

// ── gap390 (critic) ────────────────────────────────────────────────────────────────────
// A press dock at 390 with touch, open: taps on the gap, on the capsule's pad between its
// seats and at its trailing pad, and on the dock plate's trailing pad before the gap. Each
// should be a press inside the dock: the dock stays open and nothing moves.
async function gap390(browser, out) {
    for (const scheme of schemes) for (const place of ["centred", "end"]) {
        await cell(out, `gap390 ${scheme} ${place}`, browser, TREE, `cap=1&collapse=open&on=press&place=${place}`, { width: 390, touch: true, scheme }, async (page) => {
            await sample(page, BOXES);
            await sleep(1200);
            const pts = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const main = root.querySelector(":scope > .dock-plate").getBoundingClientRect();
                const cp = root.querySelector(".dock-capsule-plate").getBoundingClientRect();
                const seats = [...root.querySelectorAll(".dock-capsule [data-seat]")].map((s) => s.getBoundingClientRect());
                const y = (cp.top + cp.bottom) / 2;
                const P = (x, yy = y) => ({ x, y: yy, hit: (document.elementFromPoint(x, yy)?.className?.baseVal ?? document.elementFromPoint(x, yy)?.className) || document.elementFromPoint(x, yy)?.tagName || null });
                return {
                    gap: P((main.right + cp.left) / 2),
                    between: P((seats[0].right + seats[1].left) / 2),
                    trailingPad: P(cp.right - 3),
                    blockPad: P((cp.left + cp.right) / 2, cp.top + 2),
                    mainTrailingPad: P(main.right - 3),
                };
            });
            const T = () => page.evaluate(() => performance.now() - window.__S.t0);
            const res = {};
            for (const [name, p] of Object.entries(pts)) {
                const t = await T();
                await page.touchscreen.tap(p.x, p.y);
                await sleep(700);
                res[name] = { hit: p.hit, ...still((await page.evaluate(() => window.__S.rows)), t, Infinity) };
            }
            await stop(page);
            return res;
        });
    }
}

// ── hostedge (critic) ──────────────────────────────────────────────────────────────────
// SITES.md step 3 and the README move a host's `border` onto `.dock-plate`. The invitation's
// rule is in Tailwind's utilities layer, after the library's components layer; here it is an
// unlayered sheet, which sits after both the same way. On the held clock, one 16 ms step a
// frame: the seam edges' alpha (the dock plate's trailing border, the capsule plate's leading
// one) and the neck, and a strip of pixels across the seam at the folded rest and at each of
// the expand's first frames. Control: the same page with no host rule.
const HOST_BORDER = ".glass-dock .dock-plate { border: 1px solid rgb(150 120 110); }";
// hosttoken: the same host edge written through the dock's own edge tokens on the root, the
// route a host keeps the seam's fade on (dock.css: --dock-plate-*-border, --dock-plate-border-width).
const HOST_TOKEN = ".glass-dock { --dock-plate-expanded-border: rgb(150 120 110); --dock-plate-collapsed-border: rgb(150 120 110); --dock-plate-border-width: 1px; }";
async function hosttoken(browser, out) { return hostedge(browser, out, HOST_TOKEN, "host-token"); }
async function hostedge(browser, out, RULE = HOST_BORDER, LABEL = "host-border") {
    for (const width of widths) for (const scheme of schemes) for (const host of [false, true]) {
        const key = `hostedge ${width} ${scheme} ${host ? LABEL : "control"}`;
        await cell(out, key, browser, TREE, "cap=1&collapse=closed&on=hover&bm=static&place=end", { width, scheme, dpr: 1 }, async (page) => {
            if (host) await page.addStyleTag({ content: RULE });
            await sleep(300);
            const step = await held(page);
            const read = () => page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const main = root.querySelector(":scope > .dock-plate:not([data-copy])");
                const cp = root.querySelector(".dock-capsule-plate:not([data-copy])");
                const a = (c) => { const m = /rgba?\(([^)]*)\)/.exec(c); if (!m) return c; const q = m[1].split(/[ ,/]+/).filter(Boolean); return q.length > 3 ? +q[3] : 1; };
                const mb = main.getBoundingClientRect(), cb = cp.getBoundingClientRect();
                const mt = parseFloat(root.style.getPropertyValue("--dock-morph-t"));
                return { m: root.hasAttribute("data-morphing") ? 1 : 0, mt: Number.isFinite(mt) ? +mt.toFixed(3) : null, mainEdge: a(getComputedStyle(main).borderRightColor), cpEdge: a(getComputedStyle(cp).borderLeftColor), cpVis: getComputedStyle(cp).visibility, seamX: +((mb.right + cb.left) / 2).toFixed(1), top: cb.top, bottom: cb.bottom, mainR: +mb.right.toFixed(1), cpL: +cb.left.toFixed(1) };
            });
            const rest = await read();
            // the strip: 12 px across where the seam will stand, the middle half of the body's height
            const open = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                return root.getBoundingClientRect().right;
            });
            const strip = async (x) => {
                const y = rest.top + (rest.bottom - rest.top) * 0.25;
                const h = (rest.bottom - rest.top) * 0.5;
                const buf = await page.screenshot({ clip: { x: x - 6, y, width: 12, height: h }, animations: "allow" });
                return colMeans(buf);
            };
            await page.evaluate(() => window.__dock.expand());
            const frames = [];
            for (let i = 0; i < 8; i++) {
                await step();
                const f = await read();
                f.cols = await strip(f.seamX);
                frames.push(f);
            }
            // the folded rest, the same strip where frame 1's seam stood
            await page.evaluate(() => window.__dock.collapse());
            for (let i = 0; i < 40; i++) await step();
            const restCols = await strip(frames[0].seamX);
            return { rest: { ...rest, cols: restCols }, frames: frames.map((f) => ({ ...f, dip: +(Math.max(...restCols) - Math.min(...f.cols)).toFixed(1) })) };
        });
    }
}
// Column means of luminance across a strip (8-bit RGB/RGBA PNG), left to right.
function colMeans(buf) {
    let i = 8, w = 0, h = 0, ct = 0;
    const idat = [];
    while (i < buf.length) {
        const len = buf.readUInt32BE(i);
        const type = buf.toString("ascii", i + 4, i + 8);
        const data = buf.subarray(i + 8, i + 8 + len);
        if (type === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
        if (type === "IDAT") idat.push(data);
        i += 12 + len;
    }
    const bpp = ct === 6 ? 4 : 3;
    const raw = inflateSync(Buffer.concat(idat));
    const stride = w * bpp;
    const px = Buffer.alloc(w * h * bpp);
    for (let y = 0; y < h; y++) {
        const f = raw[y * (stride + 1)];
        for (let x = 0; x < stride; x++) {
            const r = raw[y * (stride + 1) + 1 + x];
            const a = x >= bpp ? px[y * stride + x - bpp] : 0;
            const b = y > 0 ? px[(y - 1) * stride + x] : 0;
            const c = x >= bpp && y > 0 ? px[(y - 1) * stride + x - bpp] : 0;
            let v = r;
            if (f === 1) v = r + a; else if (f === 2) v = r + b; else if (f === 3) v = r + ((a + b) >> 1);
            else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v = r + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c); }
            px[y * stride + x] = v & 255;
        }
    }
    const cols = [];
    for (let x = 0; x < w; x++) {
        let s = 0;
        for (let y = 0; y < h; y++) { const o = y * stride + x * bpp; s += 0.2126 * px[o] + 0.7152 * px[o + 1] + 0.0722 * px[o + 2]; }
        cols.push(+(s / h).toFixed(1));
    }
    return cols;
}

// ── rmveil (critic) ────────────────────────────────────────────────────────────────────
// Reduced motion, no capsule, the BASE tree (the release and GM-12): the mean luminance of a
// band inside the dock's plate clear of its seats (4 px under its top edge, the middle half of
// its width at the open box), each 16 ms frame of an expand and a fold on the held clock. In
// static mode the veil is the plate's background-image, which GM-12's copies neither keep nor
// ease; in live mode it is the background-color, which they do. A step at one frame is the
// largest one-frame change against the whole change.
async function rmveil(browser, out) {
    for (const width of widths) for (const scheme of schemes) for (const bm of ["live", "static"]) {
        const key = `rmveil ${BASE} ${width} ${scheme} ${bm}`;
        await cell(out, key, browser, BASE, `cap=0&collapse=closed&place=end&bm=${bm}`, { width, scheme, rm: "reduce", dpr: 1 }, async (page) => {
            await sleep(300);
            const step = await held(page);
            await page.evaluate(() => window.__dock.expand());
            for (let i = 0; i < 20; i++) await step();
            const box = await page.evaluate(() => {
                const r = document.querySelector(".glass-dock > .dock-plate").getBoundingClientRect();
                return { x: r.right - 70, y: r.top + 3, width: 40, height: 3 };
            });
            await page.evaluate(() => window.__dock.collapse());
            for (let i = 0; i < 20; i++) await step();
            const res = {};
            for (const act of ["expand", "collapse"]) {
                const means = [png(await page.screenshot({ clip: box, animations: "allow" })).mean];
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 12; i++) {
                    await step();
                    means.push(png(await page.screenshot({ clip: box, animations: "allow" })).mean);
                }
                let most = 0, at = -1;
                for (let i = 1; i < means.length; i++) { const d = Math.abs(means[i] - means[i - 1]); if (d > most) { most = d; at = i; } }
                const travel = Math.abs(means.at(-1) - means[0]);
                res[act] = { means, most: +most.toFixed(2), atFrame: at, travel: +travel.toFixed(2), share: travel > 0.5 ? +(most / travel).toFixed(3) : null };
            }
            return { box, ...res };
        });
    }
}


// ── inflight2 (critic) ─────────────────────────────────────────────────────────────────
// A press on the theme switch while the expand is in flight, centred and held at the end: what
// the press lands on (a window capture listener notes the pointerdown's and the click's seat),
// whether the theme turns, and whether the dock stays open and where it was put.
async function inflight2(browser, out) {
    for (const place of ["centred", "end"]) for (const scheme of schemes) {
        await cell(out, `inflight2 1440 ${scheme} ${place}`, browser, TREE, `cap=1&collapse=closed&on=hover&place=${place}`, { width: 1440, scheme }, async (page) => {
            await page.evaluate(() => {
                window.__hit = [];
                for (const t of ["pointerdown", "click"]) window.addEventListener(t, (e) => window.__hit.push([t, e.target?.closest?.("[data-seat]")?.dataset?.seat ?? (e.target?.className?.baseVal ?? e.target?.className ?? e.target?.tagName ?? null)]), true);
            });
            const dark0 = await page.evaluate(() => document.documentElement.classList.contains("dark"));
            await page.mouse.move(10, 10);
            await sleep(200);
            const sm = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.move(sm.x + sm.width / 2, sm.y + sm.height / 2, { steps: 4 });
            await page.waitForFunction(() => document.querySelector(".glass-dock").hasAttribute("data-morphing"), null, { timeout: 4000 });
            const at = await page.evaluate(() => {
                const r = document.querySelector("[data-seat=theme]").getBoundingClientRect();
                return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: +document.querySelector(".glass-dock").style.getPropertyValue("--dock-morph-t") || null };
            });
            await page.mouse.move(at.x, at.y);
            const tAtPress = await page.evaluate(() => +document.querySelector(".glass-dock").style.getPropertyValue("--dock-morph-t") || null);
            await page.mouse.down();
            await page.mouse.up();
            const seen = [];
            for (let i = 0; i < 12; i++) {
                await sleep(100);
                seen.push(await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("collapsed") ? 0 : 1)));
            }
            const dark1 = await page.evaluate(() => document.documentElement.classList.contains("dark"));
            return { tAtRead: at.t, tAtPress, hits: await page.evaluate(() => window.__hit), turned: dark0 !== dark1, open: seen };
        });
    }
}

const CELLS = { inflight2, hosttoken, rmveil, hostedge, idle, gap390, ident, phases, rm, press, keys, tracker, leave, pad, inflight, twin, stage, postures, cap, hold, rims, zoom, reverse };
const out = { engine, at: new Date().toISOString(), widths, schemes, tree: TREE };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const c of cells) await CELLS[c](browser, out);
} finally {
    await browser.close().catch(() => {});
    if (outPath) writeFileSync(outPath, JSON.stringify(out, null, 1));
}
