// Round 4: the round-3 critic's probe (the build's round-3 cells, and the critic's realrule,
// presstap, restcap and grp at the end), with the defaults r4 and r4b. Round 3's is r3/probe.r3.mjs.
// GM-12's fade now sets its strength as an `opacity()` filter and stands the plates down with
// `visibility`, so a copy's or a seat's strength is read as its opacity times that filter's.
// probe.mjs <engine> <out.json> <cells> [widths] [schemes]: the capsule's browser witness, round 3
// (round 2's cells, and `site` at the end). Round 2's copy is r2/tools/probe.mjs.
// Each tree's page (tools/slim) is served from <tree>/slim-dist under http://<tree>.test/slim/.
// TREE=<name> picks the tree the capsule cells read (default r3: the release, GM-12 and this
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
//   site      the invitation's dock CSS (SITES.md step 3), round 2's advice and a control: the seam's
//             edges and a strip across the seam on every frame, with motion and under reduced motion.
//   veil      reduced motion, live and static backdrop: a band in each body's plate on every frame,
//             with no capsule (BASE and TREE) and beside one (TREE).
//   sitecols  the site cell's strip at 1440 in dark, column by column, twice over.
//   sitelook  the invitation's look at rest: its CSS today, the glass moved to `.dock-plate`, or deleted.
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
const TREE = process.env.TREE ?? "critic-r4";
const BASE = process.env.BASE ?? "critic-r4b";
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
        // critic round 4: FORCE_RM=reduce runs a cell under Reduce Motion whatever it asks.
        reducedMotion: process.env.FORCE_RM ?? rm,
        colorScheme: scheme,
        hasTouch: touch,
        isMobile: touch && engine === "chromium",
    });
    await route(ctx, tree);
    // critic round 4: EXTRA_CSS, a host stylesheet in place before the dock mounts.
    if (process.env.EXTRA_CSS) {
        await ctx.addInitScript((css) => {
            document.addEventListener("DOMContentLoaded", () => {
                const s = document.createElement("style");
                s.textContent = css;
                document.head.append(s);
            });
        }, process.env.EXTRA_CSS);
    }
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
    const { ctx, page } = await open(browser, tree, "cap=0&collapse=closed" + (process.env.IDENT_EXTRA ? "&" + process.env.IDENT_EXTRA : ""), opts);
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
        const key = `ident ${BASE}/${TREE} ${width} ${scheme} ${rm}${process.env.IDENT_EXTRA ? " " + process.env.IDENT_EXTRA : ""}`;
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
        corner: root.style.getPropertyValue('--_dock-capsule-corner'),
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
        const key = `phases ${TREE} ${width} ${scheme} ${place}${extra ? " " + extra : ""}${process.env.PHASES_HELD === "1" ? " held" : ""}`;
        await cell(out, key, browser, TREE, `cap=1&collapse=closed&place=${place}${extra ? "&" + extra : ""}`, { width, scheme }, async (page) => {
            const G = process.env.PHASES_G ? Number(process.env.PHASES_G) : await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize) * 0.5);
            if (process.env.PHASES_HELD === "1") {
                // critic round 3: the same frames on the held page clock, one 16 ms step a frame.
                const step = await held(page);
                const read = () => page.evaluate((f) => (0, eval)(f)(), GEOM);
                const rows = [await read()];
                await page.evaluate(() => window.__dock.expand());
                for (let i = 0; i < 45; i++) { await step(); rows.push(await read()); }
                const iF = rows.length;
                await page.evaluate(() => window.__dock.collapse());
                for (let i = 0; i < 45; i++) { await step(); rows.push(await read()); }
                const strip = (o) => ({ ...o, restFolded: undefined, restOpen: undefined });
                return { G, held: true, expand: strip(analysePhase(rows.slice(0, iF), "expand", G)), fold: strip(analysePhase(rows.slice(iF - 1), "fold", G)) };
            }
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
    const S = (cs) => { const m = /opacity\\(([^)]+)\\)$/.exec(cs.filter); const f = m ? parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1) : 1; return +cs.opacity * f; };
    const copies = [...root.querySelectorAll('[data-copy]')].map((c) => {
        const cs = getComputedStyle(c);
        return { k: c.dataset.copy, op: +S(cs).toFixed(3), box: B(c), sh: cs.boxShadow === 'none' ? null : cs.boxShadow.slice(0, 48) };
    });
    const seats = [...root.querySelectorAll('.dock-capsule:not([data-copy]) [data-seat]')].map((s) => +S(getComputedStyle(s)).toFixed(3));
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
        const key = `rm ${TREE} ${width} ${scheme} ${place}`;
        await cell(out, key, browser, TREE, `cap=1&collapse=closed&place=${place}`, { width, scheme, rm: "reduce", dpr: 1 }, async (page) => {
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

// ── site (round 3) ─────────────────────────────────────────────────────────────────────
// The invitation's dock CSS as SITES.md step 3 now has it, against round 2's advice and a
// control. The host's sheet is unlayered, so it comes after the library's components layer as
// Tailwind's utilities layer does. Stand-ins for the invitation's tokens: its rule (a gilt at
// 55 % by day, 45 % by night) and its plate. Each host but the control keeps its box shadow on
// `.glass-dock`.
//   control      no host rule on the dock;
//   border       round 2's step 3: the border, the background and the backdrop filter on `.dock-plate`;
//   tokens       this round's: the background and the backdrop filter on `.dock-plate`, the edge's
//                colour and width in the dock's own tokens on `.glass-dock`;
//   plateshadow  (reduced motion only) round 2's README line: a box shadow on `.dock-plate`.
// The invitation's page shape: the static backdrop, the dock held at the end of its row, so the
// seam stands at one x through both changes.
// With motion, on the held clock (16 ms a frame), a whole expand then a whole fold. Every frame:
// the scalar, each seam edge's alpha (the dock plate's trailing border, the capsule plate's
// leading one) against its plate's top edge × the neck; and, while the bodies still touch, a
// 12 px strip across the seam, its largest column change from the same strip folded at rest.
// Under reduced motion, an expand then a fold, each at rest and 14 steps: the root's shadow and
// the cast copies (rmSummary), each glass copy's background colour, whether a shadow paints on
// either body, and the means of the strip across the seam and of a band just under the open
// dock plate (where a shadow on `.dock-plate` falls).
// The invitation's `--card` is its `--plate`, so its static plate is that colour, opaque, with
// the veil over it. Every host but the control carries it.
//   dropped      the edge in the dock's tokens, and the background and backdrop filter deleted
//                (no host glass on either element).
//   today        (sitelook only) the invitation's CSS as it stands: the border, the radius, the
//                background, the backdrop filter and the shadow on `.glass-dock`.
// SITE_HOSTS=<a,b,…> narrows the site cell's hosts (plateshadow runs under reduced motion only).
const HOST_BASE = `
:root { --h-rule: oklch(55% 0.11 82 / 0.55); --h-plate: oklch(98.5% 0.008 84); --card: var(--h-plate); }
:root.dark { --h-rule: oklch(72% 0.12 88 / 0.45); --h-plate: oklch(22.5% 0.045 356); --card: var(--h-plate); }
.glass-dock { box-shadow: 0 6px 20px oklch(20% 0.03 356 / 0.12); }
:root.dark .glass-dock { box-shadow: 0 6px 20px oklch(8% 0.02 356 / 0.45); }`;
const HOST_GLASS = ".glass-dock .dock-plate { background-color: oklch(from var(--h-plate) l c h / 0.78); -webkit-backdrop-filter: blur(16px) saturate(1.3); backdrop-filter: blur(16px) saturate(1.3); }";
const HOST_TOKENS = ".glass-dock { --dock-plate-expanded-border: var(--h-rule); --dock-plate-collapsed-border: var(--h-rule); --dock-plate-border-width: 1px; }";
const HOSTS = {
    control: "",
    border: `${HOST_BASE}\n${HOST_GLASS}\n.glass-dock .dock-plate { border: 1px solid var(--h-rule); }`,
    tokens: `${HOST_BASE}\n${HOST_GLASS}\n${HOST_TOKENS}`,
    dropped: `${HOST_BASE}\n${HOST_TOKENS}`,
    today: `${HOST_BASE}\n.glass-dock { border: 1px solid var(--h-rule); border-radius: 999px; background-color: oklch(from var(--h-plate) l c h / 0.78); -webkit-backdrop-filter: blur(16px) saturate(1.3); backdrop-filter: blur(16px) saturate(1.3); }`,
    plateshadow: ".glass-dock .dock-plate { box-shadow: 0 8px 14px rgb(0 0 0 / 0.5); }",
};
const SITE_HOSTS = (process.env.SITE_HOSTS ?? "control,border,tokens,dropped,plateshadow").split(",");
const ALPHA = `(c) => {
    if (!c || c === 'transparent') return 0;
    const m = /\\(([^()]*)\\)\\s*$/.exec(c);
    if (!m) return null;
    const s = m[1];
    const parts = s.split(',');
    const a = s.includes('/') ? s.split('/')[1].trim() : parts.length === 4 ? parts[3].trim() : '1';
    return a.endsWith('%') ? parseFloat(a) / 100 : +a;
}`;
const SITE_READ = `() => {
    const alpha = ${ALPHA};
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const mcs = getComputedStyle(main), ccs = getComputedStyle(cp);
    return {
        m: root.hasAttribute('data-morphing') ? 1 : 0,
        e: root.classList.contains('expanded') ? 1 : 0,
        mt: root.style.getPropertyValue('--dock-morph-t'),
        mainTop: alpha(mcs.borderTopColor), mainSeam: alpha(mcs.borderRightColor), mainW: mcs.borderRightWidth,
        cpTop: alpha(ccs.borderTopColor), cpSeam: alpha(ccs.borderLeftColor), cpW: ccs.borderLeftWidth,
        cpVis: ccs.visibility,
        mainSeamC: mcs.borderRightColor,
    };
}`;
const SITE_RM_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const B = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(1)); };
    const S = (cs) => { const m = /opacity\\(([^)]+)\\)$/.exec(cs.filter); const f = m ? parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1) : 1; return +cs.opacity * f; };
    const copies = [...root.querySelectorAll('[data-copy]')].map((c) => {
        const cs = getComputedStyle(c);
        return { k: c.dataset.copy, op: +S(cs).toFixed(3), box: B(c), sh: cs.boxShadow === 'none' ? null : cs.boxShadow.slice(0, 64), bg: cs.backgroundColor };
    });
    const seats = [...root.querySelectorAll('.dock-capsule:not([data-copy]) [data-seat]')].map((s) => +S(getComputedStyle(s)).toFixed(3));
    const mcs = getComputedStyle(main), ccs = getComputedStyle(cp);
    return {
        e: root.classList.contains('expanded') ? 1 : 0,
        rootShadow: getComputedStyle(root).boxShadow,
        root: B(root), main: B(main), mainOp: +mcs.opacity, mainVis: mcs.visibility, mainBg: mcs.backgroundColor, mainSh: mcs.boxShadow,
        cp: B(cp), cpOp: +ccs.opacity, cpVis: ccs.visibility, cpSh: ccs.boxShadow,
        copies, seats, capInert: !!root.querySelector('.dock-capsule')?.closest('[inert]'),
    };
}`;

function stepShare(vals) {
    let most = 0, at = -1;
    for (let i = 1; i < vals.length; i++) {
        const d = Math.abs(vals[i] - vals[i - 1]);
        if (d > most) { most = d; at = i; }
    }
    const travel = Math.max(...vals) - Math.min(...vals);
    return { most: +most.toFixed(2), at, travel: +travel.toFixed(2), share: travel > 0.5 ? +(most / travel).toFixed(3) : null };
}

async function siteMotion(page) {
    const step = await held(page);
    const read = () => page.evaluate((f) => (0, eval)(f)(), SITE_READ);
    const at = await page.evaluate(() => {
        const r = document.querySelector(".dock-capsule-plate:not([data-copy])").getBoundingClientRect();
        return { left: r.left, top: r.top, bottom: r.bottom };
    });
    const h = at.bottom - at.top;
    const clip = { x: Math.round(at.left) - 6, y: Math.round(at.top + h * 0.25), width: 12, height: Math.round(h * 0.5) };
    const strip = async () => colMeans(await page.screenshot({ clip, animations: "allow" }));
    const restCols = await strip();
    const delta = (cols) => +Math.max(...cols.map((c, x) => Math.abs(c - restCols[x]))).toFixed(1);
    const w = 0.55;
    const res = { clip };
    for (const act of ["expand", "collapse"]) {
        const rows = [];
        await page.evaluate((a) => window.__dock[a](), act);
        for (let i = 0; i < 40; i++) {
            await step();
            const f = await read();
            const mt = parseFloat(f.mt);
            const T = f.m ? (f.e ? mt : 1 - mt) : f.e ? 1 : 0;
            f.T = +T.toFixed(4);
            f.neck = Math.min(1, Math.max(0, T / w));
            f.part = Math.min(1, Math.max(0, 1 - (1 - T) / w));
            // the strip is read while the bodies touch (no gap yet, or none left) and at the folded rest
            if ((f.m && f.part === 0) || (!f.m && !f.e)) f.d = delta(await strip());
            rows.push(f);
        }
        const morph = rows.filter((f) => f.m);
        let worstMain = 0, worstCp = 0;
        for (const f of morph) {
            worstMain = Math.max(worstMain, Math.abs(f.mainSeam - f.mainTop * f.neck));
            if (f.cpVis !== "hidden") worstCp = Math.max(worstCp, Math.abs(f.cpSeam - f.cpTop * f.neck));
        }
        // the strip's series: from the folded rest (0) on an expand, to the folded rest after a fold
        const touching = rows.filter((f) => f.d !== undefined);
        const firstRest = touching.findIndex((f) => !f.m);
        const series = act === "expand" ? [0, ...touching.filter((f) => f.m).map((f) => f.d)] : touching.slice(0, firstRest + 1).map((f) => f.d);
        const first = morph[0];
        res[act] = {
            frames: morph.length,
            first: first && { T: first.T, neck: +first.neck.toFixed(4), mainTop: first.mainTop, mainSeam: first.mainSeam, cpTop: first.cpTop, cpSeam: first.cpSeam, mainW: first.mainW, cpW: first.cpW, colour: first.mainSeamC },
            worstMain: +worstMain.toFixed(4),
            worstCp: +worstCp.toFixed(4),
            edges: morph.map((f) => [f.T, f.mainSeam, f.cpSeam]),
            strip: { vals: series, first: act === "expand" ? series[1] : series.at(-2), ...stepShare(series) },
        };
    }
    return res;
}

async function siteRm(page) {
    const step = await held(page);
    const read = () => page.evaluate((f) => (0, eval)(f)(), SITE_RM_READ);
    // the open rest first, to place the strip and the band, then back to the folded rest
    await page.evaluate(() => window.__dock.expand());
    for (let i = 0; i < 20; i++) await step();
    const open = await read();
    await page.evaluate(() => window.__dock.collapse());
    for (let i = 0; i < 20; i++) await step();
    const cp = open.cp, main = open.main;
    const h = cp[3] - cp[1];
    const seam = { x: Math.round(cp[0]) - 6, y: Math.round(cp[1] + h * 0.25), width: 12, height: Math.round(h * 0.5) };
    const under = { x: Math.round(main[0] + (main[2] - main[0]) * 0.2), y: Math.round(main[3] + 2), width: Math.round((main[2] - main[0]) * 0.6), height: 4 };
    const res = { seam, under, open: { mainBg: open.mainBg, mainSh: open.mainSh.slice(0, 64), rootShadow: open.rootShadow.slice(0, 64) } };
    for (const act of ["expand", "collapse"]) {
        const frames = [], seamM = [], underM = [];
        const take = async () => {
            frames.push(await read());
            seamM.push(png(await page.screenshot({ clip: seam, animations: "allow" })));
            underM.push(png(await page.screenshot({ clip: under, animations: "allow" })));
        };
        await take();
        await page.evaluate((a) => window.__dock[a](), act);
        for (let i = 0; i < 14; i++) {
            await step();
            await take();
        }
        const fade = frames.slice(1);
        const glass = fade.flatMap((f) => f.copies.filter((c) => c.k === "glass" || c.k === "hold").map((c) => c.bg));
        const casts = fade.flatMap((f) => f.copies.filter((c) => c.k === "cast").map((c) => c.sh));
        const s = rmSummary(frames);
        res[act] = {
            frames: s.frames, kinds: s.kinds, rootShadow: s.rootShadow, castOld: s.castOld, castNew: s.castNew, castStep: s.castStep,
            doubleCast: s.doubleCast, noCast: s.noCast, glassShadow: s.glassShadow, seatsMin: s.seatsMin,
            restBg: [frames[0].mainBg, frames.at(-1).mainBg],
            glassBg: [...new Set(glass)],
            castSh: [...new Set(casts)],
            bodyShadow: frames.map((f) => ((f.mainVis !== "hidden" && f.mainOp > 0 && f.mainSh !== "none") || (f.cpVis !== "hidden" && f.cpOp > 0 && f.cpSh !== "none") || f.copies.some((c) => c.k !== "cast" && c.sh) ? 1 : 0)),
            seam: seriesSummary(seamM, "mean"),
            under: seriesSummary(underM, "mean"),
        };
    }
    return res;
}

async function site(browser, out) {
    const query = "cap=1&collapse=closed&on=hover&bm=static&place=end";
    for (const width of widths) for (const scheme of schemes) {
        for (const host of SITE_HOSTS.filter((h) => h !== "plateshadow")) {
            await cell(out, `site motion ${width} ${scheme} ${host}`, browser, TREE, query, { width, scheme, dpr: 1 }, async (page) => {
                if (HOSTS[host]) await page.addStyleTag({ content: HOSTS[host] });
                await sleep(300);
                return siteMotion(page);
            });
        }
        for (const host of SITE_HOSTS) {
            await cell(out, `site rm ${width} ${scheme} ${host}`, browser, TREE, query, { width, scheme, rm: "reduce", dpr: 1 }, async (page) => {
                if (HOSTS[host]) await page.addStyleTag({ content: HOSTS[host] });
                await sleep(300);
                return siteRm(page);
            });
        }
    }
}

// ── sitelook (round 3) ─────────────────────────────────────────────────────────────────
// The invitation's look at rest, static backdrop, held at the end: its CSS today against the
// CSS step 3 could give it (the glass moved to `.dock-plate`, or deleted), with no capsule and
// with one, open and folded. Each: the dock plate's computed background, backdrop filter and
// border; the root's border box; the mean and spread of a band inside the dock's plate clear
// of its seats (3 px under its top edge, near its trailing end); open with a capsule, the mean
// of the gap.
async function sitelook(browser, out) {
    for (const width of widths) for (const scheme of schemes) for (const cap of [0, 1]) for (const host of ["today", "tokens", "dropped"]) {
        await cell(out, `sitelook ${width} ${scheme} cap${cap} ${host}`, browser, TREE, `cap=${cap}&collapse=closed&on=hover&bm=static&place=end`, { width, scheme, dpr: 1 }, async (page) => {
            await page.addStyleTag({ content: HOSTS[host] });
            await sleep(300);
            const step = await held(page);
            const res = {};
            for (const act of ["expand", "collapse"]) {
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 40; i++) await step();
                const at = await page.evaluate(() => {
                    const root = document.querySelector(".glass-dock");
                    const main = root.querySelector(":scope > .dock-plate:not([data-copy])");
                    const cp = root.querySelector(".dock-capsule-plate:not([data-copy])");
                    const m = main.getBoundingClientRect(), r = root.getBoundingClientRect(), c = cp ? cp.getBoundingClientRect() : null;
                    const cs = getComputedStyle(main);
                    return {
                        root: [r.left, r.right, r.top, r.bottom].map((v) => +v.toFixed(1)),
                        main: [m.left, m.right, m.top, m.bottom].map((v) => +v.toFixed(1)),
                        cp: c && getComputedStyle(cp).visibility !== "hidden" ? [c.left, c.right] : null,
                        bg: `${cs.backgroundColor} | ${cs.backgroundImage.slice(0, 90)}`,
                        lens: cs.backdropFilter,
                        edge: `${cs.borderTopWidth} ${cs.borderTopColor}`,
                        rootEdge: `${getComputedStyle(root).borderTopWidth} ${getComputedStyle(root).borderTopColor}`,
                    };
                });
                const band = { x: Math.round(at.main[1] - 60), y: Math.round(at.main[2] + 3), width: 30, height: 3 };
                const look = { ...at, band: png(await page.screenshot({ clip: band, animations: "allow" })) };
                if (at.cp && at.cp[0] - at.main[1] > 3) look.gap = png(await page.screenshot({ clip: { x: Math.round(at.main[1]) + 2, y: Math.round(at.main[2] + 8), width: Math.max(1, Math.round(at.cp[0] - at.main[1]) - 4), height: 20 }, animations: "allow" }));
                res[act === "expand" ? "open" : "folded"] = look;
            }
            return res;
        });
    }
}

// ── veil (round 3) ─────────────────────────────────────────────────────────────────────
// Reduced motion, the dock held at the end of its row, live and static backdrop: an expand and
// a fold on the held clock, each at rest and 14 steps. Every frame, the mean luminance of a
// band inside a body's plate, 3 px under its top edge and clear of the seats, at the box that
// body has open: the dock's plate near its trailing end (with no capsule on BASE and on TREE,
// and beside the capsule on TREE), and the capsule's plate. With it, the live plate's
// `background-image` at rest and each glass copy's on the change's first frame. A static plate
// paints its veil as a gradient over `--card` (adaptive-legibility.css), so this reads whether
// the fade's copies keep that veil.
const VEIL_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const B = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(1)); };
    const img = (el) => getComputedStyle(el).backgroundImage.slice(0, 140);
    const S = (cs) => { const m = /opacity\\(([^)]+)\\)$/.exec(cs.filter); const f = m ? parseFloat(m[1]) / (m[1].endsWith('%') ? 100 : 1) : 1; return +cs.opacity * f; };
    return {
        t: getComputedStyle(root).getPropertyValue('--dock-expand-t').trim(),
        main: B(main), mainImg: img(main), cp: cp ? B(cp) : null, cpImg: cp ? img(cp) : null,
        copies: [...root.querySelectorAll('[data-copy]')].filter((c) => c.dataset.copy === 'glass' || c.dataset.copy === 'hold').map((c) => ({ k: c.dataset.copy, op: +S(getComputedStyle(c)).toFixed(3), box: B(c), img: img(c) })),
    };
}`;
async function veil(browser, out) {
    const runs = [];
    for (const bm of ["live", "static"]) {
        runs.push({ tree: BASE, cap: 0, bm }, { tree: TREE, cap: 0, bm }, { tree: TREE, cap: 1, bm });
    }
    for (const width of widths) for (const scheme of schemes) for (const r of runs) {
        // VEIL_PLACE=centred reads the centred dock (round 4); the default is the dock held at the end.
        const place = process.env.VEIL_PLACE ?? "end";
        const key = `veil ${r.tree} cap${r.cap} ${r.bm} ${width} ${scheme}${place === "end" ? "" : " " + place}`;
        await cell(out, key, browser, r.tree, `cap=${r.cap}&collapse=closed&place=${place}&bm=${r.bm}`, { width, scheme, rm: "reduce", dpr: 1 }, async (page) => {
            await sleep(300);
            const step = await held(page);
            const read = () => page.evaluate((f) => (0, eval)(f)(), VEIL_READ);
            await page.evaluate(() => window.__dock.expand());
            for (let i = 0; i < 20; i++) await step();
            const open = await read();
            await page.evaluate(() => window.__dock.collapse());
            for (let i = 0; i < 20; i++) await step();
            const bands = { main: { x: Math.round(open.main[2] - 70), y: Math.round(open.main[1] + 3), width: 40, height: 3 } };
            if (open.cp) bands.cp = { x: Math.round(open.cp[0] + 30), y: Math.round(open.cp[1] + 3), width: Math.max(4, Math.round(open.cp[2] - open.cp[0] - 60)), height: 3 };
            const res = { bands, openImg: open.mainImg };
            for (const act of ["expand", "collapse"]) {
                const means = Object.fromEntries(Object.keys(bands).map((b) => [b, []]));
                const shoot = async () => { for (const b of Object.keys(bands)) means[b].push(png(await page.screenshot({ clip: bands[b], animations: "allow" })).mean); };
                const rest = await read();
                await shoot();
                await page.evaluate((a) => window.__dock[a](), act);
                let first = null;
                for (let i = 0; i < 14; i++) {
                    await step();
                    if (i === 0) first = await read();
                    await shoot();
                }
                res[act] = {
                    restImg: rest.mainImg,
                    firstCopies: first.copies.map((c) => `${c.k} ${c.op} ${c.box[0]}-${c.box[2]} ${c.img}`),
                    ...Object.fromEntries(Object.entries(means).map(([b, vals]) => [b, { vals, ...stepShare(vals) }])),
                };
            }
            return res;
        });
    }
}

// ── sitecols (round 3) ─────────────────────────────────────────────────────────────────
// The site cell's strip at 1440 in dark, column by column, on every frame the bodies touch,
// twice over each in a new context: the token host and the control. It reads whether a lone
// frame's large change in that strip repeats, and where in the strip it falls.
async function sitecols(browser, out) {
    for (const host of ["tokens", "control"]) for (const pass of [1, 2]) {
        await cell(out, `sitecols 1440 dark ${host} ${pass}`, browser, TREE, "cap=1&collapse=closed&on=hover&bm=static&place=end", { width: 1440, scheme: "dark", dpr: 1 }, async (page) => {
            if (HOSTS[host]) await page.addStyleTag({ content: HOSTS[host] });
            await sleep(300);
            const step = await held(page);
            const read = () => page.evaluate((f) => (0, eval)(f)(), SITE_READ);
            const at = await page.evaluate(() => {
                const r = document.querySelector(".dock-capsule-plate:not([data-copy])").getBoundingClientRect();
                return { left: r.left, top: r.top, bottom: r.bottom };
            });
            const h = at.bottom - at.top;
            const clip = { x: Math.round(at.left) - 6, y: Math.round(at.top + h * 0.25), width: 12, height: Math.round(h * 0.5) };
            const rest = colMeans(await page.screenshot({ clip, animations: "allow" }));
            const rows = { rest };
            for (const act of ["expand", "collapse"]) {
                rows[act] = [];
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 24; i++) {
                    await step();
                    const f = await read();
                    const mt = parseFloat(f.mt);
                    const T = f.m ? (f.e ? mt : 1 - mt) : f.e ? 1 : 0;
                    if ((f.m && T <= 0.45) || (!f.m && !f.e)) rows[act].push({ T: +T.toFixed(4), cols: colMeans(await page.screenshot({ clip, animations: "allow" })) });
                }
            }
            return { clip, ...rows };
        });
    }
}

// Column means of luminance across a strip (8-bit RGB/RGBA PNG), left to right (the critic's,
// round 2).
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


// ── critic round 3 ─────────────────────────────────────────────────────────────────────
// realrule: the invitation's rule token as its CSS writes it (a relative colour of a registered
// colour, its alpha a registered number), given to the dock's edge tokens as SITES step 3 says,
// against the same colour written as a literal. Every frame of an expand and a fold: each seam
// edge's colour and alpha against the top edge's x the neck; the page still alive at the end.
const RULE_REAL = `
@property --gilt-body { syntax: "<color>"; inherits: true; initial-value: oklch(55% 0.11 82); }
@property --rule-alpha { syntax: "<number>"; inherits: true; initial-value: 0.55; }
:root { --gilt-body: oklch(55% 0.11 82); --rule-alpha: 0.55; --rule: oklch(from var(--gilt-body) l c h / var(--rule-alpha)); --card: oklch(98.5% 0.008 84); }
:root.dark { --gilt-body: oklch(72% 0.12 88); --rule-alpha: 0.45; --card: oklch(22.5% 0.045 356); }
.glass-dock { --dock-plate-expanded-border: var(--rule); --dock-plate-collapsed-border: var(--rule); --dock-plate-border-width: 1px; box-shadow: 0 6px 20px oklch(20% 0.03 356 / 0.12); }`;
const RULE_LIT = `
:root { --rule: oklch(55% 0.11 82 / 0.55); --card: oklch(98.5% 0.008 84); }
:root.dark { --rule: oklch(72% 0.12 88 / 0.45); --card: oklch(22.5% 0.045 356); }
.glass-dock { --dock-plate-expanded-border: var(--rule); --dock-plate-collapsed-border: var(--rule); --dock-plate-border-width: 1px; box-shadow: 0 6px 20px oklch(20% 0.03 356 / 0.12); }`;
async function realrule(browser, out) {
    const query = "cap=1&collapse=closed&on=hover&bm=static&place=end";
    for (const width of widths) for (const scheme of schemes) for (const [name, css] of [["real", RULE_REAL], ["literal", RULE_LIT]]) {
        await cell(out, `realrule ${width} ${scheme} ${name}`, browser, TREE, query, { width, scheme, dpr: 1 }, async (page) => {
            await page.addStyleTag({ content: css });
            await sleep(300);
            const step = await held(page);
            const read = () => page.evaluate((f) => (0, eval)(f)(), SITE_READ);
            const rows = [];
            const restFolded = await read();
            for (const act of ["expand", "collapse"]) {
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 0; i < 30; i++) { await step(); const f = await read(); f.act = act; rows.push(f); }
            }
            const w = 0.55;
            let worst = 0, morphing = 0, firstExpand = null;
            for (const f of rows) {
                if (!f.m) continue;
                morphing++;
                const mt = parseFloat(f.mt);
                const T = f.e ? mt : 1 - mt;
                const neck = Math.min(1, Math.max(0, T / w));
                worst = Math.max(worst, Math.abs(f.mainSeam - f.mainTop * neck));
                if (f.cpVis !== "hidden") worst = Math.max(worst, Math.abs(f.cpSeam - f.cpTop * neck));
                if (!firstExpand && f.act === "expand") firstExpand = { T: +T.toFixed(4), mainTop: f.mainTop, mainSeam: f.mainSeam, cpSeam: f.cpSeam, colour: f.mainSeamC };
            }
            const restOpen = rows.filter((f) => f.act === "expand").at(-1);
            const alive = await page.evaluate(() => !!document.querySelector(".glass-dock") && document.readyState);
            return { morphing, worstSeamVsTopNeck: +worst.toFixed(4), firstExpand, restOpen: { mainTop: restOpen.mainTop, mainSeam: restOpen.mainSeam, cpTop: restOpen.cpTop, cpSeam: restOpen.cpSeam, colour: restOpen.mainSeamC, w: restOpen.mainW }, restFolded: { mainTop: restFolded.mainTop, mainSeam: restFolded.mainSeam, colour: restFolded.mainSeamC }, alive };
        });
    }
}

// presstap: a folded press dock at 390 by touch. A tap on the capsule's switch, then on its song
// seat: the dock stays folded and nothing moves, the theme turns. Then the summary opens it, a tap
// on the switch keeps it open and still, and a tap outside folds it.
async function presstap(browser, out) {
    for (const scheme of schemes) {
        await cell(out, `presstap 390 touch closed/press ${scheme}`, browser, TREE, "cap=1&collapse=closed&on=press", { width: 390, touch: true, scheme }, async (page) => {
            await sample(page, BOXES);
            await sleep(800);
            const T = () => page.evaluate(() => performance.now() - window.__S.t0);
            const dark = () => page.evaluate(() => document.documentElement.classList.contains("dark"));
            const posture = () => page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "open" : "folded"));
            const d0 = await dark();
            const t1 = await T();
            await page.tap("[data-seat=theme]");
            await sleep(900);
            const d1 = await dark();
            const p1 = await posture();
            const t2 = await T();
            await page.tap("[data-seat=song]");
            await sleep(900);
            const p2 = await posture();
            const t3 = await T();
            await page.tap(".dock-layer--summary");
            await sleep(900);
            const p3 = await posture();
            const t4 = await T();
            await page.tap("[data-seat=theme]");
            await sleep(900);
            const p4 = await posture();
            const d4 = await dark();
            const t5 = await T();
            await page.touchscreen.tap(195, 120);
            await sleep(900);
            const p5 = await posture();
            const { rows } = await stop(page);
            return {
                foldedThemeTap: { posture: p1, turned: d1 !== d0, still: still(rows, t1, t2) },
                foldedSongTap: { posture: p2, still: still(rows, t2, t3) },
                summaryTap: p3,
                openThemeTap: { posture: p4, turned: d4 !== d1, still: still(rows, t4, t5) },
                outsideTap: p5,
            };
        });
    }
}

// restcap: a hover dock at 1440, opened from the summary. A press on the song seat with the
// pointer kept on it for 8 s, then the pointer kept in the gap for 8 s: the dock stays open and
// still. Then the pointer leaves: the dock folds on its own window.
async function restcap(browser, out) {
    for (const scheme of schemes) for (const place of ["centred", "end"]) {
        await cell(out, `restcap 1440 ${scheme} ${place}`, browser, TREE, `cap=1&collapse=closed&on=hover&place=${place}`, { width: 1440, scheme }, async (page) => {
            await sample(page, BOXES);
            const at = async (sel) => { const b = await page.locator(sel).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
            const T = () => page.evaluate(() => performance.now() - window.__S.t0);
            const posture = () => page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "open" : "folded"));
            await page.mouse.move(10, 10);
            await sleep(200);
            const sm = await at(".dock-layer--summary");
            await page.mouse.move(sm.x, sm.y, { steps: 6 });
            await sleep(1500);
            const opened = await posture();
            const song = await at("[data-seat=song]");
            await page.mouse.move(song.x, song.y, { steps: 6 });
            await sleep(400);
            await page.mouse.down();
            await page.mouse.up();
            const t1 = await T();
            const samples1 = [];
            for (let i = 0; i < 8; i++) { await sleep(1000); samples1.push(await posture()); }
            const gap = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const main = root.querySelector(":scope > .dock-plate").getBoundingClientRect();
                const cp = root.querySelector(".dock-capsule-plate").getBoundingClientRect();
                const x = (main.right + cp.left) / 2, y = (cp.top + cp.bottom) / 2;
                return { x, y, hit: document.elementFromPoint(x, y)?.className ?? null };
            });
            await page.mouse.move(gap.x, gap.y, { steps: 3 });
            const t2 = await T();
            const samples2 = [];
            for (let i = 0; i < 8; i++) { await sleep(1000); samples2.push(await posture()); }
            const t3 = await T();
            await page.mouse.move(gap.x, 40, { steps: 6 });
            const samples3 = [];
            for (let i = 0; i < 8; i++) { await sleep(1000); samples3.push(await posture()); }
            const { rows } = await stop(page);
            return { opened, onSong: samples1, onSongStill: still(rows, t1, t2), gapHit: gap.hit, inGap: samples2, inGapStill: still(rows, t2, t3), afterLeave: samples3 };
        });
    }
}

// grp: the tracker's posture (a dock that never folds, a capsule) with tab seats that carry words,
// their run wrapped in a `contents` group as the tracker's is (grp=1) or not (grp=0), on the
// witness page (round 4: TREE's own page, which takes grp=). The root's and the run's role, each
// seat's width and whether its word overflows it, with "The day" current and then "Photographer",
// and the Tab stops among the run's seats and among the capsule's.
const GRP_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const seats = [...root.querySelectorAll('.dock-run [data-seat]')];
    return {
        role: root.getAttribute('role'), runRole: root.querySelector('.dock-run').getAttribute('role'),
        seats: seats.map((s) => { const r = s.getBoundingClientRect(); return { id: s.dataset.seat, w: +r.width.toFixed(1), cur: s.getAttribute('aria-current') === 'page', over: s.scrollWidth > s.clientWidth + 1 }; }),
        tabbable: [...root.querySelectorAll('.dock-run [data-seat]')].filter((s) => s.getAttribute('tabindex') !== '-1').length,
        capsuleStops: [...new Set(root.querySelectorAll('.dock-capsule button, .dock-capsule [data-glass-dock-seat]'))].filter((s) => s.tabIndex >= 0).length,
    };
}`;
async function grp(browser, out) {
    for (const g of ["1", "0"]) for (const scheme of schemes) {
        await cell(out, `grp ${g} 1440 ${scheme}`, browser, TREE, `cap=1&collapse=never&grp=${g}`, { width: 1440, scheme }, async (page) => {
            await sleep(500);
            const before = await page.evaluate((f) => (0, eval)(f)(), GRP_READ);
            await page.click("[data-seat=photos]");
            await sleep(900);
            const after = await page.evaluate((f) => (0, eval)(f)(), GRP_READ);
            return { before, after };
        });
    }
}


// ── lens (critic round 4) ──────────────────────────────────────────────────────────────
// The live backdrop's lens where the two bodies meet, which no round has read: the stage's
// backdrop is given a hard edge at the seam (the trailing region's leading edge, folded), the
// dock held at the end of its row so the seam stays put through the morph. A 32 px strip across
// the seam, 4 px tall and clear of the seats, on every frame of an expand and a fold on the held
// clock: the column means, and the means 4 to 12 px either side of the seam. The control is the
// #persistent-end twin of the same seats, one plate throughout.
const LENS_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    return { m: root.hasAttribute('data-morphing') ? 1 : 0, e: root.classList.contains('expanded') ? 1 : 0, mt: root.style.getPropertyValue('--dock-morph-t'), cpVis: cp ? getComputedStyle(cp).visibility : null };
}`;
async function lens(browser, out) {
    const variants = [{ q: "cap=1", name: "capsule" }, { q: "cap=0&pe=1", name: "twin" }];
    const edge = process.env.LENS_EDGE ?? "#262626,#d9d9d9";
    const [dark, light] = edge.split(",");
    for (const width of widths) for (const scheme of schemes) for (const v of variants) {
        const key = `lens ${v.name} end ${width} ${scheme}`;
        await cell(out, key, browser, TREE, `${v.q}&collapse=closed&on=hover&bm=live&place=end`, { width, scheme, dpr: 1 }, async (page) => {
            await sleep(400);
            const at = await page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const region = root.querySelector(":scope > .dock-controls > .dock-capsule, :scope > .dock-controls > .dock-persistent-end");
                const r = region.getBoundingClientRect(), b = root.getBoundingClientRect();
                return { seam: r.left, top: b.top, bottom: b.bottom };
            });
            await page.evaluate(([x, a, b]) => {
                document.querySelector(".stage").style.background = `linear-gradient(to right, ${a} 0 ${x}px, ${b} ${x}px 100%)`;
            }, [at.seam, dark, light]);
            await sleep(300);
            const step = await held(page);
            const read = () => page.evaluate((f) => (0, eval)(f)(), LENS_READ);
            const clip = { x: Math.round(at.seam) - 16, y: Math.round(at.top + 3), width: 32, height: 4 };
            const shot = async () => colMeans(await page.screenshot({ clip, animations: "allow" }));
            const side = (cols, a, b) => +(cols.slice(a, b).reduce((s, v) => s + v, 0) / (b - a)).toFixed(2);
            const res = { at, clip };
            for (const act of ["expand", "collapse"]) {
                const rows = [];
                const rest = await shot();
                rows.push({ f: 0, ...(await read()), L: side(rest, 4, 12), R: side(rest, 20, 28), cols: rest });
                await page.evaluate((a) => window.__dock[a](), act);
                for (let i = 1; i <= 24; i++) {
                    await step();
                    const cols = await shot();
                    rows.push({ f: i, ...(await read()), L: side(cols, 4, 12), R: side(cols, 20, 28), cols: i <= 3 || i >= 22 ? cols : undefined });
                }
                res[act] = { rows, L: stepShare(rows.map((r) => r.L)), R: stepShare(rows.map((r) => r.R)) };
                await sleep(200);
                for (let i = 0; i < 10; i++) await step();
            }
            return res;
        });
    }
}

// ── grasp (critic round 4) ─────────────────────────────────────────────────────────────
// The held register on both bodies: an open hover dock (opened from the summary), a mouse held
// down on the capsule's song seat, then on a run seat. Each plate's data-held, its carriers, and
// the computed paint the register gives a held plate (its edge colour and its carriers' opacity),
// held and after the release; and the dock's boxes, which a hold must not move.
const GRASP_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const plates = [root.querySelector(':scope > .dock-plate:not([data-copy])'), root.querySelector('.dock-capsule-plate:not([data-copy])')];
    const B = (el) => { const r = el.getBoundingClientRect(); return [r.left, r.right].map((v) => +v.toFixed(1)); };
    return {
        e: root.classList.contains('expanded') ? 1 : 0, rootHeld: root.hasAttribute('data-held'),
        root: B(root),
        plates: plates.map((p) => { const cs = getComputedStyle(p); return {
            held: p.hasAttribute('data-held'), box: B(p), edge: cs.borderTopColor, bg: cs.backgroundColor, clip: cs.clipPath,
            carriers: [...p.querySelectorAll(':scope > .glass-grasp-carrier')].map((c) => { const k = getComputedStyle(c); return c.dataset.grasp + ':' + (+k.opacity).toFixed(2) + ':' + k.backdropFilter.slice(0, 40); }),
        }; }),
    };
}`;
async function grasp(browser, out) {
    for (const width of widths) for (const scheme of schemes) for (const place of (process.env.GRASP_PLACES ?? "end,centred").split(",")) {
        await cell(out, `grasp ${width} ${scheme} ${place}`, browser, TREE, `cap=1&collapse=closed&on=hover&place=${place}&slider=1`, { width, scheme }, async (page) => {
            await sleep(400);
            const read = () => page.evaluate((f) => (0, eval)(f)(), GRASP_READ);
            await page.mouse.move(10, 10);
            await sleep(200);
            const summary = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.move(summary.x + summary.width / 2, summary.y + summary.height / 2, { steps: 6 });
            await sleep(1500);
            const open = await read();
            const res = { open };
            for (const seat of ["level", "song"]) {
                const b = await page.locator(seat === "level" ? ".dock-run [role=slider]" : `[data-seat=${seat}]`).first().boundingBox();
                await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 });
                await sleep(200);
                await page.mouse.down();
                await sleep(450);
                const held = await read();
                await page.mouse.up();
                await sleep(900);
                const after = await read();
                res[seat] = { held, after };
            }
            return res;
        });
    }
}

// ── graspdiag (critic round 4) ─────────────────────────────────────────────────────────
// Where a press on the run's slider lands and what the dock does over the next 600 ms, on the
// capsule dock and on a dock with no capsule (this tree and the base), to tell the harness's
// fold from the dock's.
async function graspdiag(browser, out) {
    const runs = [{ tree: TREE, cap: 1 }, { tree: TREE, cap: 0 }, { tree: BASE, cap: 0 }];
    for (const width of widths) for (const r of runs) {
        await cell(out, `graspdiag ${r.tree} cap${r.cap} ${width}`, browser, r.tree, `cap=${r.cap}&collapse=closed&on=hover&place=end&slider=1`, { width }, async (page) => {
            await sleep(400);
            await page.mouse.move(10, 10);
            await sleep(200);
            const summary = await page.locator(".dock-layer--summary").boundingBox();
            await page.mouse.move(summary.x + summary.width / 2, summary.y + summary.height / 2, { steps: 6 });
            await sleep(1500);
            const probe = () => page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const th = root.querySelector(".dock-run [role=slider]");
                const b = th?.getBoundingClientRect();
                const r = root.getBoundingClientRect();
                const x = b ? b.left + b.width / 2 : 0, y = b ? b.top + b.height / 2 : 0;
                const hit = b ? document.elementFromPoint(x, y) : null;
                return { e: root.classList.contains("expanded"), held: root.hasAttribute("data-held"), root: [r.left, r.right].map(Math.round), thumb: b ? [b.left, b.top, b.width, b.height].map(Math.round) : null, hit: hit ? hit.tagName + "." + String(hit.className).slice(0, 60) + (hit.closest(".glass-dock") ? " in-dock" : " OUT") : null, carriers: root.querySelectorAll(".glass-grasp-carrier").length };
            });
            const before = await probe();
            if (!before.thumb) return { before };
            const x = before.thumb[0] + before.thumb[2] / 2, y = before.thumb[1] + before.thumb[3] / 2;
            await page.mouse.move(x, y, { steps: 4 });
            await sleep(200);
            const at = await probe();
            await page.mouse.down();
            const samples = [];
            for (let i = 0; i < 6; i++) { await sleep(100); samples.push(await probe()); }
            await page.mouse.up();
            await sleep(900);
            const after = await probe();
            return { before, at, samples: samples.map((s) => `${s.e ? "open" : "folded"} held=${s.held} carriers=${s.carriers}`), after };
        });
    }
}

// ── edge (critic round 4) ──────────────────────────────────────────────────────────────
// The dock plate's leading edge through a morph. Its inline edges scale with the plate on the
// morph axis and nothing counter-scales their width: the root's s on a dock without a capsule,
// the dock plate's own m beside one. The edge is given the invitation's shape (1 px, a strong
// rule colour, through the dock's edge tokens) over a flat page; on every frame of an expand and
// a fold on the held clock, a strip 4 px tall across the plate's painted leading edge at its
// middle: the darkest column's depth below the page. Capsule against the #persistent-end twin.
const EDGE_CSS = `.glass-dock{--dock-plate-expanded-border:rgb(120 90 60);--dock-plate-collapsed-border:rgb(120 90 60);--dock-plate-border-width:1px}`;
async function edge(browser, out) {
    const variants = [{ q: "cap=1", name: "capsule" }, { q: "cap=0&pe=1", name: "twin" }];
    for (const width of widths) for (const place of ["end", "centred"]) for (const v of variants) {
        await cell(out, `edge ${v.name} ${place} ${width}`, browser, TREE, `${v.q}&collapse=closed&on=hover&bm=static&place=${place}`, { width, scheme: "light", dpr: 2 }, async (page) => {
            await page.addStyleTag({ content: EDGE_CSS + " .stage{background:#f2f2f2 !important}" });
            await sleep(400);
            const step = await held(page);
            const at = () => page.evaluate(() => {
                const root = document.querySelector(".glass-dock");
                const p = root.querySelector(":scope > .dock-plate:not([data-copy])").getBoundingClientRect();
                return { l: p.left, top: p.top, h: p.height, m: root.hasAttribute("data-morphing") ? 1 : 0, t: root.style.getPropertyValue("--dock-morph-t") };
            });
            const res = {};
            for (const act of ["expand", "collapse"]) {
                const rows = [];
                for (let i = 0; i <= 24; i++) {
                    if (i === 1) { await page.evaluate((a) => window.__dock[a](), act); }
                    if (i >= 1) await step();
                    const a = await at();
                    const clip = { x: Math.max(0, Math.round(a.l) - 4), y: Math.round(a.top + a.h / 2 - 2), width: 10, height: 4 };
                    const cols = colMeans(await page.screenshot({ clip, animations: "allow" }));
                    const page0 = Math.max(...cols);
                    rows.push({ f: i, m: a.m, t: a.t ? +(+a.t).toFixed(3) : null, l: +a.l.toFixed(1), depth: +(page0 - Math.min(...cols)).toFixed(1) });
                }
                res[act] = { rows, depth: stepShare(rows.map((r) => r.depth)) };
                for (let i = 0; i < 10; i++) await step();
            }
            return res;
        });
    }
}

const CELLS = { edge, graspdiag, lens, grasp, grp, realrule, presstap, restcap, ident, phases, rm, press, keys, tracker, leave, pad, inflight, twin, stage, postures, cap, hold, rims, zoom, reverse, site, veil, sitecols, sitelook };
const out = { engine, at: new Date().toISOString(), widths, schemes, tree: TREE };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const c of cells) await CELLS[c](browser, out);
} finally {
    await browser.close().catch(() => {});
    if (outPath) writeFileSync(outPath, JSON.stringify(out, null, 1));
}
