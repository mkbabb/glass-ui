// probe.mjs <engine> <out.json> <cells> [widths] [schemes]: the capsule's browser witness.
// Each tree's page (tools/slim) is served from <tree>/slim-dist under http://<tree>.test/slim/.
// One browser per run, a new context per cell; each page, context and the browser closed in
// finally. Cells:
//   ident   the dock with no #capsule, base against build, on the page's faked clock (16 ms a
//           frame): the dock's DOM, the computed style of every element in it and every box,
//           at rest and on every frame of an expand and a fold, with motion allowed and under
//           reduced motion. Equal or not, frame by frame.
//   phases  build, the capsule dock, centred and held at the end, motion allowed: every painted
//           frame of an expand and a fold. The seam corner and the gap against the scalar, the
//           capsule's plate on its region, the dock's plate from the root's leading edge, the
//           run's visible end against the dock's plate, and each quantity's largest one-frame
//           step as a share of its travel.
//   press   build: the tracker's case (390, touch, collapse open, expand on press): a tap on the
//           theme, then on the song, 1.2 s after load; at 1440 with a mouse (expand on hover):
//           the pointer resting on the folded capsule, a hover-open, a press on the theme, a
//           press in the gap, the pointer leaving. Every frame: the root's and the capsule's
//           boxes, the posture, the morph flag.
//   keys    build: Tab, the arrows, Home, End and Escape, folded and open.
//   rm      build, reduced motion: an expand and a fold. Every frame: the capsule plate's
//           strength and visibility, its copies, the dock's plate and its copies.
//   cap     the dock with no #capsule, base and build, its run wider than its row: the dock's
//           plate's trailing corner over a fold.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../trees");
const [engine = "chromium", outPath, cellArg = "phases", widthArg = "390,1440", schemeArg = "light,dark"] = process.argv.slice(2);
const cells = cellArg.split(",");
const widths = widthArg.split(",").map(Number);
const schemes = schemeArg.split(",");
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

async function open(browser, tree, query, { width = 1440, rm = "no-preference", scheme = "light", touch = false } = {}) {
    const ctx = await browser.newContext({
        viewport: { width, height: width < 600 ? 844 : 900 },
        deviceScaleFactor: 2,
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
    return { s: parts.join('\\n'), t: root.style.getPropertyValue('--dock-morph-t'), m: root.hasAttribute('data-morphing') };
}`;

async function identRun(browser, tree, opts) {
    const { ctx, page } = await open(browser, tree, "cap=0&collapse=closed", opts);
    try {
        // The same normalisation on both trees: CSS transitions run on the engine's own
        // clock, which no script can hold, so they are made instant; the page's script clock
        // is installed and paused, and every frame is one 16 ms step of it.
        await page.addStyleTag({ content: "*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }" });
        await sleep(400);
        // A fixed start, so the frame grid falls the same way in every run.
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
        const key = `ident ${width} ${scheme} ${rm}`;
        try {
            const base = await identRun(browser, "base", { width, scheme, rm });
            const build = await identRun(browser, "build", { width, scheme, rm });
            const n = Math.min(base.length, build.length);
            let differing = 0, first = null, morphing = 0;
            for (let i = 0; i < n; i++) {
                if (base[i].m) morphing++;
                if (base[i].s !== build[i].s || base[i].t !== build[i].t) {
                    differing++;
                    if (!first) first = { frame: base[i].label, ...firstDiff(base[i].s, build[i].s), tBase: base[i].t, tBuild: build[i].t };
                }
            }
            const moved = new Set(base.map((f) => f.s)).size;
            out[key] = { frames: n, distinctFrames: moved, morphingFrames: morphing, differing, first };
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
        root: R(root), row: R(row), main: R(main), mainLaid: main.offsetWidth, cp: R(cp), region: R(region), run: R(run),
        cpVis: ccs.visibility, cpOp: +ccs.opacity,
        mainTR: mcs.borderTopRightRadius, mainTL: mcs.borderTopLeftRadius, cpTL: ccs.borderTopLeftRadius, cpTR: ccs.borderTopRightRadius,
        mainEdgeA: alpha(mcs.borderRightColor), cpEdgeA: alpha(ccs.borderLeftColor), cpEdgeTrailA: alpha(ccs.borderRightColor),
        clip: rcs.clipPath, runOp: Math.max(+rcs.opacity, 0),
        shadow: getComputedStyle(root).boxShadow.length,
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

function analysePhase(rows, dir, G, place) {
    // The frames of one morph: from the first frame flagged to the first frame after it unflagged.
    const i0 = rows.findIndex((r) => r.m === 1);
    if (i0 < 0) return { error: "no morph frame" };
    let i1 = rows.slice(i0).findIndex((r) => r.m === 0);
    i1 = i1 < 0 ? rows.length - 1 : i0 + i1;
    const before = rows[i0 - 1], after = rows[i1];
    const frames = rows.slice(i0, i1);
    const w = 0.55;
    const restOpen = dir === "expand" ? after : before;
    const rRest = radius(restOpen.cpTR).v; // the capsule plate's trailing corner: the rest corner
    const seamRest = radius(restOpen.mainTR).v || rRest;
    const out = { frames: frames.length, worst: {}, steps: {}, checks: {} };
    const bad = (name, v) => { out.worst[name] = Math.max(out.worst[name] ?? 0, +v.toFixed(3)); };
    const series = { mainW: [], gap: [], capLeft: [], seamV: [], rootW: [], runVisEnd: [] };
    let runOver = 0, plateOff = 0, mainStartOff = 0, seamOff = 0, gapOff = 0, cpHiddenMid = 0;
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
            series.mainW.push(f.main[1] - f.main[0]);
            series.gap.push(gap);
            series.seamV.push(seamV);
            bad("gap-vs-part(px)", Math.abs(gap - G * part));
            if (Math.abs(gap - G * part) > 0.75) gapOff++;
            bad("seam-vs-neck(px)", Math.abs(seamV - seamRest * neck));
            if (Math.abs(seamV - seamRest * neck) > 0.75) seamOff++;
            const po = Math.max(Math.abs(f.cp[0] - f.region[0]), Math.abs(f.cp[1] - f.region[1]));
            bad("capsule-plate-vs-region(px)", po);
            if (po > 0.5) plateOff++;
            const mo = Math.abs(f.main[0] - f.root[0]);
            bad("main-start-vs-root(px)", mo);
            if (mo > 0.5) mainStartOff++;
            if (f.cpVis === "hidden") cpHiddenMid++;
            if (f.runOp > 0.001) {
                const visEnd = f.run[1] - clipRight(f.clip);
                series.runVisEnd.push(visEnd);
                const over = visEnd - f.main[1];
                bad("run-past-main(px)", over);
                if (over > 0.5) runOver++;
            }
        }
    }
    const stepShare = (xs) => {
        if (xs.length < 2) return null;
        const travel = Math.abs(xs.at(-1) - xs[0]);
        let most = 0;
        for (let i = 1; i < xs.length; i++) most = Math.max(most, Math.abs(xs[i] - xs[i - 1]));
        return { travel: +travel.toFixed(2), most: +most.toFixed(2), share: travel > 1 ? +(most / travel).toFixed(3) : null };
    };
    for (const [k, xs] of Object.entries(series)) out.steps[k] = stepShare(xs);
    out.checks = { gapOff, seamOff, plateOff, mainStartOff, runOver, cpHiddenMid, seamRest, rRest };
    out.capsuleTravel = +(series.capLeft.at(-1) - series.capLeft[0]).toFixed(2);
    out.restFolded = dir === "expand" ? before : after;
    out.restOpen = restOpen;
    out.firstFrame = frames[0];
    return out;
}

async function phases(browser, out, extra = "") {
    for (const width of widths) for (const scheme of schemes) for (const place of ["centred", "end"]) {
        const key = `phases ${width} ${scheme} ${place}${extra ? " " + extra : ""}`;
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "build", `cap=1&collapse=closed&place=${place}${extra ? "&" + extra : ""}`, { width, scheme }));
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
            if (process.env.DUMP) writeFileSync(process.env.DUMP, JSON.stringify({ rows, marks }, null, 0));
            const exp = analysePhase(rows.slice(0, iF), "expand", G, place);
            const fold = analysePhase(rows.slice(iF - 1), "fold", G, place);
            const rowBox = rows[0].row;
            const folded = exp.restFolded;
            out[key] = {
                G,
                expand: { ...exp, restFolded: undefined, restOpen: undefined },
                fold: { ...fold, restFolded: undefined, restOpen: undefined },
                rest: {
                    folded: { root: folded.root, region: folded.region, cpVis: folded.cpVis, main: folded.main },
                    open: { root: exp.restOpen.root, main: exp.restOpen.main, cp: exp.restOpen.cp, region: exp.restOpen.region, cpVis: exp.restOpen.cpVis },
                    row: rowBox,
                    foldedCentreOff: +((folded.root[0] + folded.root[1]) / 2 - (rowBox[0] + rowBox[1]) / 2).toFixed(2),
                    foldedEndOff: +(folded.root[1] - rowBox[1]).toFixed(2),
                },
            };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]?.error ?? { e: out[key].expand?.checks, es: out[key].expand?.steps, f: out[key].fold?.checks, ct: [out[key].expand?.capsuleTravel, out[key].fold?.capsuleTravel] }).slice(0, 600));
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
    // The tracker's case: 390, touch, collapse open, expand on press.
    {
        const key = "press 390 touch open/press";
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "build", "cap=1&collapse=open&on=press", { width: 390, touch: true }));
            await sample(page, BOXES);
            await sleep(1200);
            const t1 = (await page.evaluate(() => performance.now() - window.__S.t0));
            await page.tap("[data-seat=theme]");
            await sleep(1000);
            const t2 = (await page.evaluate(() => performance.now() - window.__S.t0));
            await page.tap("[data-seat=song]");
            await sleep(1000);
            const { rows } = await stop(page);
            out[key] = { before: rows.find((r) => r.t >= t1 - 40), theme: still(rows, t1 - 40, t2), song: still(rows, t2, Infinity), after: rows.at(-1) };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 500));
    }
    // A fine pointer, expand on hover.
    {
        const key = "press 1440 mouse closed/hover";
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "build", "cap=1&collapse=closed&on=hover", { width: 1440 }));
            await sample(page, BOXES);
            const at = async (sel) => {
                const b = await page.locator(sel).boundingBox();
                return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
            };
            const T = () => page.evaluate(() => performance.now() - window.__S.t0);
            await page.mouse.move(10, 10);
            await sleep(200);
            // The pointer comes to rest on the folded capsule's theme seat: no wait starts.
            const th = await at("[data-seat=theme]");
            const tRest = await T();
            await page.mouse.move(th.x, th.y, { steps: 6 });
            await sleep(1500);
            const tSummary = await T();
            // Onto the folded face's summary: the hover opens it.
            const sm = await at(".dock-layer--summary");
            await page.mouse.move(sm.x, sm.y, { steps: 6 });
            await sleep(1500);
            // A press on the theme while open.
            const th2 = await at("[data-seat=theme]");
            await page.mouse.move(th2.x, th2.y, { steps: 6 });
            await sleep(300);
            const tPress = await T();
            await page.mouse.down();
            await page.mouse.up();
            await sleep(900);
            // A press in the gap.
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
            // The pointer leaves after the capsule press: the idle window, not the fold at once.
            const tLeave = await T();
            await page.mouse.move(th2.x, 40, { steps: 6 });
            await sleep(1500);
            const tEnd = await T();
            const { rows } = await stop(page);
            const at0 = (t) => rows.find((r) => r.t >= t) ?? rows.at(-1);
            out[key] = {
                restOnCapsuleFolded: still(rows, tRest, tSummary),
                summaryHoverOpened: at0(tSummary + 1450).e === 1,
                themePress: still(rows, tPress, tGap),
                gapHit: gap.hit,
                gapPress: still(rows, tGap, tLeave),
                leaveAfterPress: still(rows, tLeave, tEnd),
            };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 700));
    }
}

// ── keys ───────────────────────────────────────────────────────────────────────────────
async function keys(browser, out) {
    const key = "keys 1440";
    let ctx, page;
    try {
        ({ ctx, page } = await open(browser, "build", "cap=1&collapse=closed&on=press", { width: 1440 }));
        const focus = () => page.evaluate(() => {
            const a = document.activeElement;
            return a?.dataset?.seat ?? (a?.classList?.contains("dock-layer--summary") ? "summary" : a?.tagName ?? null);
        });
        const posture = () => page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "open" : "folded"));
        const log = [];
        const press = async (k) => {
            await page.keyboard.press(k);
            await sleep(450);
            log.push({ key: k, focus: await focus(), posture: await posture() });
        };
        const stops = () => page.evaluate(() => [...document.querySelectorAll("[data-seat]")].filter((s) => s.getAttribute("tabindex") === "0" && !s.closest("[inert]")).map((s) => s.dataset.seat));
        log.push({ folded: true, stops: await stops() });
        await press("Tab");
        await press("Tab");
        await press("Tab");
        await press("Shift+Tab");
        await press("Shift+Tab");
        await press("Enter");
        log.push({ open: true, stops: await stops() });
        // One stop: Tab leaves the pair, Shift+Tab comes back to the stop.
        await press("Tab");
        await press("Shift+Tab");
        // Six cards and two capsule seats: seven steps to the end, and an eighth stays there.
        for (let i = 0; i < 8; i++) await press("ArrowRight");
        await press("ArrowLeft");
        await press("Home");
        await press("End");
        await press("Escape");
        log.push({ after: true, stops: await stops() });
        await press("Tab");
        await press("Shift+Tab");
        out[key] = log;
    } catch (e) {
        out[key] = { error: String(e).slice(0, 400) };
    } finally {
        await page?.close().catch(() => {});
        await ctx?.close().catch(() => {});
    }
    console.log(key, JSON.stringify(out[key]).slice(0, 1500));
}

// ── rm ─────────────────────────────────────────────────────────────────────────────────
const RM_READ = `() => {
    const root = document.querySelector('.glass-dock');
    const cp = root.querySelector('.dock-capsule-plate:not([data-copy])');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const copies = [...root.querySelectorAll('[data-copy]')].map((c) => ({ k: c.dataset.copy, cap: c.classList.contains('dock-capsule-plate'), op: +getComputedStyle(c).opacity, vis: getComputedStyle(c).visibility, sh: getComputedStyle(c).boxShadow !== 'none' }));
    const seats = [...root.querySelectorAll('.dock-capsule [data-seat]')].map((s) => +getComputedStyle(s).opacity);
    return { e: root.classList.contains('expanded') ? 1 : 0, cpOp: +getComputedStyle(cp).opacity, cpVis: getComputedStyle(cp).visibility, mainOp: +getComputedStyle(main).opacity, rootShadow: getComputedStyle(root).boxShadow !== 'none', copies, seats, capInert: !!root.querySelector('.dock-capsule').closest('[inert]') };
}`;
async function rm(browser, out) {
    for (const width of widths) for (const place of ["centred", "end"]) {
        const key = `rm ${width} ${place}`;
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, "build", `cap=1&collapse=closed&place=${place}`, { width, rm: "reduce" }));
            await sample(page, RM_READ);
            await sleep(100);
            await mark(page, "expand");
            await page.evaluate(() => window.__dock.expand());
            await sleep(500);
            await mark(page, "fold");
            await page.evaluate(() => window.__dock.collapse());
            await sleep(500);
            const { rows, marks } = await stop(page);
            const iF = marks.find((m) => m.n === "fold").i;
            const iE = marks.find((m) => m.n === "expand").i;
            const summarise = (rs) => {
                const cp = rs.map((r) => (r.cpVis === "hidden" ? 0 : r.cpOp));
                const capCopies = rs.map((r) => r.copies.filter((c) => c.cap && c.vis !== "hidden").map((c) => c.op));
                let jump = 0;
                for (let i = 1; i < cp.length; i++) jump = Math.max(jump, Math.abs(cp[i] - cp[i - 1]));
                return {
                    capsulePlate: cp.map((v) => +v.toFixed(2)),
                    capsuleCopies: capCopies.map((xs) => xs.map((v) => +v.toFixed(2))),
                    mostStep: +jump.toFixed(2),
                    seatsMin: Math.min(...rs.flatMap((r) => r.seats)),
                    capInert: rs.some((r) => r.capInert),
                    copyShadow: rs.some((r) => r.copies.some((c) => c.sh)),
                    rootShadowAll: rs.every((r) => r.rootShadow),
                    copyKinds: [...new Set(rs.flatMap((r) => r.copies.map((c) => c.k + (c.cap ? ":cap" : ""))))],
                };
            };
            out[key] = { expand: summarise(rows.slice(iE, iF)), fold: summarise(rows.slice(iF)) };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 900));
    }
}

// ── cap ────────────────────────────────────────────────────────────────────────────────
// The dock with no #capsule, base and build, a run wider than its row: the dock's plate's
// trailing corner over an expand and a fold, and its largest one-frame step.
const CORNER = `() => {
    const root = document.querySelector('.glass-dock');
    const main = root.querySelector(':scope > .dock-plate:not([data-copy])');
    const cs = getComputedStyle(main);
    return { m: root.hasAttribute('data-morphing') ? 1 : 0, e: root.classList.contains('expanded') ? 1 : 0, tr: parseFloat(cs.borderTopRightRadius.split(' ').at(-1)), anim: cs.animationName };
}`;
async function cap(browser, out) {
    for (const [width, place] of [[390, "centred"], [1440, "end"]]) for (const tree of ["base", "build"]) {
        const key = `cap ${width} ${place} ${tree}`;
        let ctx, page;
        try {
            ({ ctx, page } = await open(browser, tree, `cap=0&collapse=closed&place=${place}`, { width }));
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
            out[key] = { openCorner: fold[0].tr, openAnim: fold[0].anim, foldCorners: fold.map((r) => +r.tr.toFixed(2)), mostStep: +most.toFixed(2), atFrame: at };
        } catch (e) {
            out[key] = { error: String(e).slice(0, 400) };
        } finally {
            await page?.close().catch(() => {});
            await ctx?.close().catch(() => {});
        }
        console.log(key, JSON.stringify(out[key]).slice(0, 600));
    }
}

const out = { engine, at: new Date().toISOString(), widths, schemes };
const browser = await pw[engine].launch({ headless: true });
try {
    for (const c of cells) {
        if (c === "ident") await ident(browser, out);
        else if (c === "phases") await phases(browser, out);
        else if (c === "press") await press(browser, out);
        else if (c === "keys") await keys(browser, out);
        else if (c === "rm") await rm(browser, out);
        else if (c === "cap") await cap(browser, out);
    }
} finally {
    await browser.close().catch(() => {});
    if (outPath) writeFileSync(outPath, JSON.stringify(out, null, 1));
}
