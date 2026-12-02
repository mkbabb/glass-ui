// probe.mjs <engine> <out.json> [--only onset,restx,rmv,keep,toolbar,tap]
//
// The critic's witnesses (round 2), on the critic's page (tools/critic-r2/harness) built
// by tools/build-witness.sh from 11.1.2's source (trees/cr2-cb) and from 11.1.2 with
// cure.patch (trees/cr2-cc), served to each context through page routes (no server
// process). One browser per run, a new context per cell, every page, context and the
// browser closed in a finally. Playwright's WebKit is not Safari: no toolbar, no
// minimized-bar tap zone, no safe-area inset.
//
// Every rendered frame is read from a ResizeObserver callback (after layout, before
// paint), as in round 1: the plate's box, the root's layout size on the morph axis, the
// reserved `--dock-expanded-px`, the morph flag, the window's size, the folded face's,
// the toggle's and each seat's box, the panes' opacity, the run's scroll offset, and two
// counts of getComputedStyle calls: those whose stack names `capture` (the measure) and
// those whose stack names `constraintOf` but not `capture` (the host-style check).
//
// ONSET   the first frame of an open and of a fold (tracker 390, 390 scrolled, 430; demo
//         390; tracker and demo desk 1440): each element that shows, its inline step into
//         the first morph frame against the plate edge's. ONSET_CSS adds a rule.
// RESTX   a resize at rest, then the other posture. The window steps from A to B over 18
//         frames with the dock at rest, then the dock opens or folds. Read: the morph's
//         reserved size against the size it settles at, its first frame against the rest
//         before it, the step at the handover, and the rest after it against a fresh page
//         at B. Placements: `seat` (a horizontal dock in a box sized by the dock, capped
//         at calc(100vw - 32px)), `rail` (a vertical dock in a box sized by the dock,
//         glass's 80vh cap) and the tracker's desk dock (a viewport-wide parent).
// RMV     Reduce Motion on and off, the vertical rail opened and folded: each element's
//         travel on the cross axis (the inline axis) while it shows. The cure centres the
//         leaving face of a horizontal dock only.
// KEEP    the tracker's phone dock at 390 (eight icon seats, the run scrolls): opened, the
//         run scrolled to 100 px, folded, opened again; the run's offset at each rest and
//         its seats' step in the first frame of each morph. With KEEP_CSS set, that rule is
//         added to the page (an experiment).
// TOOLBAR round 1's: the viewport's height steps 50 px over 18 frames at rest folded, at
//         rest open, opening from a tap at the fourth step and folding from a tap outside
//         at the fourth step, in the tracker's placement (eight seats, the 24 px lift on a
//         coarse pointer) and the demo's.
// TAP     round 1's: the first touch on a fresh, scrolled page a tap on the toggle of the
//         folded dock.
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const [engineName, outPath, ...rest] = process.argv.slice(2);
const oi = rest.indexOf("--only");
const only = new Set((oi >= 0 ? rest[oi + 1] : "restx,rmv,keep,toolbar,tap").split(","));
const TREES_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "trees");
const TREES = (process.env.CRITIC_TREES ?? "cr2-cb,cr2-cc").split(",");
const LABEL = { "cr2-cb": "base", "cr2-cc": "cure" };
const KEEP_CSS = process.env.KEEP_CSS ?? "";
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const INIT = () => {
    Error.stackTraceLimit = 60;
    const M = { frames: [], rec: false, calls: 0, hostCalls: 0, self: false };
    window.__M = M;
    const gcs = window.getComputedStyle;
    window.getComputedStyle = function (el, pseudo) {
        if (M.rec && !M.self) {
            const stack = new Error().stack || "";
            if (/\bcapture\b/.test(stack)) M.calls++;
            else if (/\bconstraintOf\b/.test(stack)) M.hostCalls++;
        }
        return gcs.call(window, el, pseudo);
    };
    const r = (el) => {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [b.left, b.top, b.right, b.bottom].map((v) => Math.round(v * 100) / 100);
    };
    M.read = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return;
        M.self = true;
        try {
            const vertical = root.classList.contains("vertical");
            const run = root.querySelector(".dock-run");
            const summary = root.querySelector(".dock-layer--summary");
            const cs = gcs.call(window, root);
            M.frames.push({
                t: Math.round(performance.now() * 10) / 10,
                iw: innerWidth,
                ih: innerHeight,
                morph: root.hasAttribute("data-morphing"),
                exp: root.classList.contains("expanded"),
                size: Number.parseFloat(vertical ? cs.height : cs.width),
                reserved: Number.parseFloat(root.style.getPropertyValue("--dock-expanded-px")) || null,
                plate: r(root.querySelector(".dock-plate")),
                toggle: r(root.querySelector(".dark-mode-toggle-button")),
                face: r(summary?.firstElementChild ?? null),
                so: summary ? +Number.parseFloat(gcs.call(window, summary).opacity).toFixed(3) : null,
                fo: run ? +Number.parseFloat(gcs.call(window, run).opacity).toFixed(3) : null,
                scroll: run ? Math.round((vertical ? run.scrollTop : run.scrollLeft) * 100) / 100 : null,
                seats: [...(run?.children ?? [])].filter((c) => c.hasAttribute("data-glass-dock-seat")).map((s) => r(s)),
                calls: M.calls,
                hostCalls: M.hostCalls,
            });
        } finally {
            M.self = false;
        }
    };
    M.start = () => {
        M.frames = [];
        M.calls = 0;
        M.hostCalls = 0;
        M.rec = true;
        const probe = document.createElement("div");
        probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none;opacity:0";
        document.body.appendChild(probe);
        let flip = false;
        const ro = new ResizeObserver(() => M.read());
        ro.observe(probe);
        const tick = () => {
            if (!M.rec) return;
            flip = !flip;
            probe.style.width = flip ? "2px" : "1px";
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        M.stop = () => {
            M.rec = false;
            ro.disconnect();
            probe.remove();
        };
    };
};

const frame = (page, n = 1) =>
    page.evaluate(
        (k) =>
            new Promise((res) => {
                let i = 0;
                const f = () => (++i >= k ? res() : requestAnimationFrame(f));
                requestAnimationFrame(f);
            }),
        n,
    );

async function newContext(browser, options) {
    const ctx = await browser.newContext(options);
    await ctx.addInitScript(INIT);
    for (const tree of TREES) {
        const root = join(TREES_DIR, tree, "dist-safari");
        await ctx.route(`http://${tree}.critic.test/**`, async (route) => {
            const url = new URL(route.request().url());
            let path = normalize(decodeURIComponent(url.pathname)).replace(/^\/+/, "");
            if (!path || path.endsWith("/")) path += "index.html";
            try {
                const body = await readFile(join(root, path));
                await route.fulfill({ status: 200, body, contentType: TYPES[extname(path)] ?? "application/octet-stream" });
            } catch {
                await route.fulfill({ status: 404, body: "not found" });
            }
        });
    }
    return ctx;
}

async function settle(page) {
    await page.waitForSelector(".glass-dock");
    await page.evaluate(() => document.fonts.ready);
    await frame(page, 3);
    await page.waitForFunction(() => !document.querySelector(".glass-dock")?.hasAttribute("data-morphing"));
    await page.waitForTimeout(300);
}

const stopRead = (page) =>
    page.evaluate(() => {
        window.__M.stop();
        return window.__M.frames;
    });

const settledAt = (page, posture) =>
    page.waitForFunction(
        (p) => {
            const el = document.querySelector(".glass-dock");
            return !!el && el.classList.contains(p) && !el.hasAttribute("data-morphing");
        },
        posture,
        { timeout: 8000 },
    );

const extent = (f, vertical) => (f.plate ? (vertical ? f.plate[3] - f.plate[1] : f.plate[2] - f.plate[0]) : null);
const r2 = (v) => (v === null || v === undefined ? v : Math.round(v * 100) / 100);

/* The plate's change from the last morph frame to the first rest frame, against the
   largest change over the last four morph frames (round 1's). */
function handover(frames, vertical) {
    const last = frames.map((f) => f.morph).lastIndexOf(true);
    if (last < 0 || last + 1 >= frames.length) return null;
    const step = extent(frames[last + 1], vertical) - extent(frames[last], vertical);
    let motion = 0;
    for (let i = Math.max(1, last - 3); i <= last; i++) motion = Math.max(motion, Math.abs(extent(frames[i], vertical) - extent(frames[i - 1], vertical)));
    return { step: r2(step), lastMotion: r2(motion) };
}

/* The first morph frame against the rest frame before it, and the largest step after. */
function onset(frames, vertical) {
    const first = frames.findIndex((f) => f.morph);
    if (first < 1) return null;
    const start = extent(frames[first], vertical) - extent(frames[first - 1], vertical);
    let next = 0;
    for (let i = first + 1; i < Math.min(frames.length, first + 4); i++) next = Math.max(next, Math.abs(extent(frames[i], vertical) - extent(frames[i - 1], vertical)));
    return { start: r2(start), next3: r2(next) };
}

const plateAt = (page, vertical) =>
    page.evaluate((v) => {
        const b = document.querySelector(".glass-dock .dock-plate").getBoundingClientRect();
        return Math.round((v ? b.height : b.width) * 100) / 100;
    }, vertical);

/* ── restx ───────────────────────────────────────────────────────────── */

async function restx(browser, tree, cell) {
    const { place, desk, from, to, start } = cell;
    const vertical = place === "rail";
    const ctx = await newContext(browser, { viewport: from, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            const q = `place=${place}&collapse=${start}&expand=press${desk ? "&desk=1" : ""}`;
            await page.goto(`http://${tree}.critic.test/?${q}`);
            await settle(page);
            await page.mouse.move(2, 2);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            for (let i = 1; i <= 18; i++) {
                await page.setViewportSize({
                    width: Math.round(from.width + ((to.width - from.width) * i) / 18),
                    height: Math.round(from.height + ((to.height - from.height) * i) / 18),
                });
                await frame(page, 1);
            }
            await page.waitForTimeout(400);
            const during = await stopRead(page);
            const restBefore = await plateAt(page, vertical);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            const opening = start === "closed";
            await page.evaluate((o) => window.__dock.value[o ? "expand" : "collapse"](), opening);
            await settledAt(page, opening ? "expanded" : "collapsed");
            await page.waitForTimeout(300);
            const frames = await stopRead(page);
            const restAfter = await plateAt(page, vertical);
            const settledSize = frames[frames.length - 1].size;
            // The expanded size the morph should reserve: the open's settled size, or the
            // expanded rest the fold left (read from the frame before it).
            const firstMorph = frames.findIndex((f) => f.morph);
            const expandedRest = opening ? settledSize : firstMorph > 0 ? frames[firstMorph - 1].size : null;
            const morphs = frames.filter((f) => f.morph);
            const stale = morphs.filter((f) => expandedRest !== null && Math.abs((f.reserved ?? 0) - expandedRest) > 1).length;
            return {
                witness: "restx",
                tree: LABEL[tree] ?? tree,
                place: desk ? `${place}-desk` : place,
                from,
                to,
                start,
                callsDuringResize: during[during.length - 1]?.calls ?? 0,
                restBefore,
                restAfter,
                expandedRest,
                reservedSeen: [...new Set(morphs.map((f) => f.reserved))].slice(0, 6),
                staleMorphFrames: stale,
                morphFrames: morphs.length,
                onset: onset(frames, vertical),
                handover: handover(frames, vertical),
            };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

async function freshAt(browser, tree, cell) {
    const { place, desk, to, start } = cell;
    const vertical = place === "rail";
    const ctx = await newContext(browser, { viewport: to, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            const end = start === "closed" ? "open" : "closed";
            await page.goto(`http://${tree}.critic.test/?place=${place}&collapse=${end}&expand=press${desk ? "&desk=1" : ""}`);
            await settle(page);
            await page.mouse.move(2, 2);
            await page.waitForTimeout(200);
            return plateAt(page, vertical);
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── rmv ─────────────────────────────────────────────────────────────── */

function travel(frames, axis) {
    // axis "inline": left/right edges; "block": top/bottom edges.
    const lo = axis === "inline" ? 0 : 1;
    const hi = axis === "inline" ? 2 : 3;
    const keys = {};
    const add = (k, b) => {
        if (b) (keys[k] ??= []).push(b);
    };
    for (const f of frames) {
        add("toggle", f.toggle);
        if ((f.so ?? 0) > 0.02) add("face", f.face);
    }
    const out = {};
    for (const [k, list] of Object.entries(keys)) {
        const a = list.map((b) => b[lo]);
        const z = list.map((b) => b[hi]);
        out[k] = r2(Math.max(Math.max(...a) - Math.min(...a), Math.max(...z) - Math.min(...z)));
    }
    return out;
}

async function rmv(browser, tree, motion) {
    const ctx = await newContext(browser, { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: motion });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=rail&collapse=closed&expand=press`);
            await settle(page);
            if (ONSET_CSS) await page.addStyleTag({ content: ONSET_CSS });
            await page.mouse.move(900, 600);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.evaluate(() => window.__dock.value.expand());
            await settledAt(page, "expanded");
            await page.waitForTimeout(400);
            const open = await stopRead(page);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.evaluate(() => window.__dock.value.collapse());
            await settledAt(page, "collapsed");
            await page.waitForTimeout(400);
            const fold = await stopRead(page);
            return { witness: "rmv", tree: LABEL[tree] ?? tree, motion, open: travel(open, "inline"), fold: travel(fold, "inline") };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── keep ────────────────────────────────────────────────────────────── */

async function keep(browser, tree) {
    const ctx = await newContext(browser, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=tracker&collapse=closed`);
            await settle(page);
            if (KEEP_CSS) await page.addStyleTag({ content: KEEP_CSS });
            const tapFace = async () => {
                const c = await page.evaluate(() => {
                    const b = document.querySelector(".glass-dock .dock-layer--summary").getBoundingClientRect();
                    return { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 };
                });
                await page.touchscreen.tap(c.x, c.y);
            };
            const seatStep = (frames) => {
                const first = frames.findIndex((f) => f.morph);
                if (first < 1) return null;
                const a = frames[first - 1].seats;
                const b = frames[first].seats;
                let m = 0;
                for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] && b[i]) m = Math.max(m, Math.abs(b[i][0] - a[i][0]));
                return r2(m);
            };
            await tapFace();
            await settledAt(page, "expanded");
            await page.waitForTimeout(300);
            await page.evaluate(() => document.querySelector(".glass-dock .dock-run").scrollTo({ left: 100, behavior: "instant" }));
            await page.waitForTimeout(500);
            const scrolled = await page.evaluate(() => document.querySelector(".glass-dock .dock-run").scrollLeft);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.touchscreen.tap(6, 200);
            await settledAt(page, "collapsed");
            await page.waitForTimeout(300);
            const fold = await stopRead(page);
            const afterFold = await page.evaluate(() => document.querySelector(".glass-dock .dock-run").scrollLeft);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await tapFace();
            await settledAt(page, "expanded");
            await page.waitForTimeout(400);
            const open = await stopRead(page);
            const afterOpen = await page.evaluate(() => document.querySelector(".glass-dock .dock-run").scrollLeft);
            const foldScroll = [...new Set(fold.filter((f) => f.morph).map((f) => f.scroll))];
            const f0 = fold.findIndex((f) => f.morph);
            const foldHead = fold.slice(Math.max(0, f0 - 2), f0 + 4).map((f) => ({ t: f.t, morph: f.morph, fo: f.fo, so: f.so, scroll: f.scroll, plate: f.plate, seats: f.seats.slice(0, 6).map((b) => b && b[0]) }));
            return { witness: "keep", tree: LABEL[tree] ?? tree, css: KEEP_CSS || null, scrolled: r2(scrolled), afterFold: r2(afterFold), afterOpen: r2(afterOpen), foldScroll, foldHead, foldSeatStep: seatStep(fold), openSeatStep: seatStep(open), openHandover: handover(open, false), foldHandover: handover(fold, false) };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── toolbar (round 1's, with the demo's placement and a host-check count) ── */

async function toolbar(browser, tree, place, w, motion, kind) {
    const H = { 390: 844, 430: 932 }[w];
    const ctx = await newContext(browser, { viewport: { width: w, height: H }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: motion });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=${place}&collapse=${kind === "rest-open" || kind === "fold" ? "open" : "closed"}`);
            await settle(page);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            for (let i = 0; i < 24; i++) {
                if (i < 18) await page.setViewportSize({ width: w, height: H - Math.round((50 * (i + 1)) / 18) });
                if (i === 3 && kind === "open") {
                    const c = await page.evaluate(() => {
                        const b = document.querySelector(".glass-dock .dock-layer--summary").getBoundingClientRect();
                        return { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 };
                    });
                    await page.touchscreen.tap(c.x, c.y);
                }
                if (i === 3 && kind === "fold") await page.touchscreen.tap(6, 200);
                await frame(page, 1);
            }
            await page.waitForTimeout(600);
            const frames = await stopRead(page);
            let framesWithCalls = 0;
            let over = 0;
            let reversals = 0;
            let lastDy = 0;
            for (let i = 1; i < frames.length; i++) {
                const f = frames[i];
                const p = frames[i - 1];
                if (f.ih !== p.ih && f.calls > p.calls) framesWithCalls++;
                if (!f.plate || !p.plate) continue;
                const dy = f.plate[3] - p.plate[3];
                over = Math.max(over, Math.abs(dy) - Math.abs(f.ih - p.ih));
                if (Math.abs(dy) > 0.05) {
                    if (lastDy && Math.sign(dy) !== Math.sign(lastDy)) reversals++;
                    lastDy = dy;
                }
            }
            const morphFrames = frames.filter((f) => f.morph).length;
            const resizeFrames = frames.filter((f, i) => i > 0 && f.ih !== frames[i - 1].ih).length;
            const last = frames[frames.length - 1];
            return { witness: "toolbar", tree: LABEL[tree] ?? tree, place, w, motion, kind, resizeFrames, framesWithCalls, calls: last.calls, hostCalls: last.hostCalls, morphFrames, reversals, worstOver: r2(over), endExpanded: last.exp };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── onset: the first frame of an open and of a fold ─────────────────────
   Each element that shows in the frame before the morph and in its first frame (the
   toggle; the folded face through an open, where it is the leaving face; each seat
   through a fold, where the run is the leaving pane), its inline step from the rest
   frame to the first morph frame, against the plate's edges' step in that frame. With
   ONSET_CSS set, that rule is added to the page (an experiment). ── */

const ONSET_CSS = process.env.ONSET_CSS ?? "";

function firstFrame(frames, leaving) {
    const i = frames.findIndex((f) => f.morph);
    if (i < 1) return null;
    const a = frames[i - 1];
    const b = frames[i];
    const plate = r2(Math.max(Math.abs(b.plate[0] - a.plate[0]), Math.abs(b.plate[2] - a.plate[2])));
    const toggle = a.toggle && b.toggle ? r2(b.toggle[0] - a.toggle[0]) : null;
    let pane = null;
    if (leaving === "face" && a.face && b.face && (b.so ?? 0) > 0.5) pane = r2(b.face[0] - a.face[0]);
    if (leaving === "seats" && (b.fo ?? 0) > 0.5) {
        let m = 0;
        for (let k = 0; k < Math.min(a.seats.length, b.seats.length); k++) {
            if (!a.seats[k] || !b.seats[k]) continue;
            const d = b.seats[k][0] - a.seats[k][0];
            if (Math.abs(d) > Math.abs(m)) m = d;
        }
        pane = r2(m);
    }
    return { plate, toggle, pane };
}

async function onsetCell(browser, tree, cell) {
    const { place, w, desk, scroll } = cell;
    const phone = !desk;
    const ctx = await newContext(browser, phone
        ? { viewport: { width: w, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
        : { viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=${place}&collapse=closed&expand=press${desk ? "&desk=1" : ""}`);
            await settle(page);
            if (ONSET_CSS) await page.addStyleTag({ content: ONSET_CSS });
            await page.mouse.move(2, 2);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.evaluate(() => window.__dock.value.expand());
            await settledAt(page, "expanded");
            await page.waitForTimeout(300);
            const open = await stopRead(page);
            if (scroll) {
                await page.evaluate((x) => document.querySelector(".glass-dock .dock-run").scrollTo({ left: x, behavior: "instant" }), scroll);
                await page.waitForTimeout(500);
            }
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.evaluate(() => window.__dock.value.collapse());
            await settledAt(page, "collapsed");
            await page.waitForTimeout(300);
            const fold = await stopRead(page);
            return { witness: "onset", tree: LABEL[tree] ?? tree, css: ONSET_CSS || null, place, w, desk: !!desk, scroll: scroll ?? 0, open: firstFrame(open, "face"), fold: firstFrame(fold, "seats"), openHandover: handover(open, false), foldHandover: handover(fold, false) };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

const ONSET_CELLS = [
    { place: "tracker", w: 390 },
    { place: "tracker", w: 390, scroll: 100 },
    { place: "tracker", w: 430 },
    { place: "demo", w: 390 },
    { place: "tracker", w: 1440, desk: true },
    { place: "demo", w: 1440, desk: true },
];

/* ── tap (round 1's) ─────────────────────────────────────────────────── */

async function firstTap(browser, tree, w, scheme, motion) {
    const ctx = await newContext(browser, { viewport: { width: w, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: scheme, reducedMotion: motion });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=tracker&collapse=closed`);
            await settle(page);
            await page.evaluate(() => window.scrollTo(0, 300));
            await frame(page, 2);
            const before = await page.evaluate(() => document.documentElement.classList.contains("dark"));
            const c = await page.evaluate(() => {
                const b = document.querySelector(".glass-dock .dark-mode-toggle-button").getBoundingClientRect();
                return { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 };
            });
            await page.touchscreen.tap(c.x, c.y);
            await page.waitForTimeout(600);
            const after = await page.evaluate(() => ({
                dark: document.documentElement.classList.contains("dark"),
                folded: document.querySelector(".glass-dock").classList.contains("collapsed"),
            }));
            return { witness: "tap", tree: LABEL[tree] ?? tree, w, scheme, motion, toggled: before !== after.dark, folded: after.folded };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── main ────────────────────────────────────────────────────────────── */

const RESTX_CELLS = [
    { place: "seat", from: { width: 1440, height: 800 }, to: { width: 600, height: 800 }, start: "closed" },
    { place: "seat", from: { width: 600, height: 800 }, to: { width: 1440, height: 800 }, start: "closed" },
    { place: "seat", from: { width: 1440, height: 800 }, to: { width: 600, height: 800 }, start: "open" },
    { place: "seat", from: { width: 600, height: 800 }, to: { width: 1440, height: 800 }, start: "open" },
    { place: "rail", from: { width: 1440, height: 900 }, to: { width: 1440, height: 500 }, start: "closed" },
    { place: "rail", from: { width: 1440, height: 500 }, to: { width: 1440, height: 900 }, start: "closed" },
    { place: "rail", from: { width: 1440, height: 900 }, to: { width: 1440, height: 500 }, start: "open" },
    { place: "rail", from: { width: 1440, height: 500 }, to: { width: 1440, height: 900 }, start: "open" },
    { place: "tracker", desk: true, from: { width: 1440, height: 900 }, to: { width: 800, height: 900 }, start: "closed" },
    { place: "tracker", desk: true, from: { width: 800, height: 900 }, to: { width: 1440, height: 900 }, start: "open" },
];

const browser = await engine.launch({ headless: true });
const rows = [];
const log = (s) => console.log(`[${new Date().toISOString().slice(11, 19)}] ${s}`);
try {
    rows.push({ witness: "meta", engine: engineName, version: browser.version(), keepCss: KEEP_CSS || null });
    log(`${engineName} ${browser.version()}`);
    for (const tree of TREES) {
        const L = LABEL[tree] ?? tree;
        if (only.has("onset")) {
            for (const cell of ONSET_CELLS) {
                const r = await onsetCell(browser, tree, cell);
                rows.push(r);
                log(`onset ${L}${ONSET_CSS ? " +css" : ""} ${cell.place} ${cell.w}${cell.scroll ? ` scrolled ${cell.scroll}` : ""}: first frame of the open ${JSON.stringify(r.open)}, of the fold ${JSON.stringify(r.fold)} (plate edge, toggle, leaving pane, inline px); handover open ${JSON.stringify(r.openHandover)}, fold ${JSON.stringify(r.foldHandover)}`);
            }
        }
        if (only.has("restx")) {
            for (const cell of RESTX_CELLS) {
                const r = await restx(browser, tree, cell);
                r.freshAtB = await freshAt(browser, tree, cell);
                rows.push(r);
                log(`restx ${L} ${r.place} ${cell.start === "closed" ? "folded" : "open"} ${cell.from.width}x${cell.from.height}->${cell.to.width}x${cell.to.height}: measure calls in the resize ${r.callsDuringResize}; then ${cell.start === "closed" ? "open" : "fold"}: reserved ${JSON.stringify(r.reservedSeen)} vs expanded rest ${r.expandedRest}, stale ${r.staleMorphFrames}/${r.morphFrames}; onset ${JSON.stringify(r.onset)}; handover ${JSON.stringify(r.handover)}; rest ${r.restAfter} vs fresh ${r.freshAtB}`);
            }
        }
        if (only.has("rmv")) {
            for (const motion of ["reduce", "no-preference"]) {
                const r = await rmv(browser, tree, motion);
                rows.push(r);
                log(`rmv ${L} ${motion}: inline travel open ${JSON.stringify(r.open)} | fold ${JSON.stringify(r.fold)}`);
            }
        }
        for (let k = 0; k < (only.has("keep") ? Number(process.env.KEEP_REPEAT ?? 1) : 0); k++) {
            const r = await keep(browser, tree);
            rows.push(r);
            log(`keep ${L}${KEEP_CSS ? " +css" : ""}: scrolled ${r.scrolled}, after fold ${r.afterFold} (through it ${JSON.stringify(r.foldScroll)}), after open ${r.afterOpen}; first-frame seat step fold ${r.foldSeatStep}, open ${r.openSeatStep}; handover open ${JSON.stringify(r.openHandover)}, fold ${JSON.stringify(r.foldHandover)}`);
        }
        if (only.has("toolbar")) {
            for (const place of ["tracker", "demo"]) {
                for (const w of [390, 430]) {
                    for (const motion of ["no-preference", "reduce"]) {
                        for (const kind of ["rest-folded", "rest-open", "open", "fold"]) {
                            const r = await toolbar(browser, tree, place, w, motion, kind);
                            rows.push(r);
                            log(`toolbar ${L} ${place} ${w} ${motion} ${kind}: resize frames ${r.resizeFrames}, frames with a measure ${r.framesWithCalls}, measure calls ${r.calls}, host-check reads ${r.hostCalls} over ${r.morphFrames} morph frames, reversals ${r.reversals}, worst over ${r.worstOver}, end expanded ${r.endExpanded}`);
                        }
                    }
                }
            }
        }
        if (only.has("tap")) {
            for (const w of [390, 430]) {
                for (const scheme of ["light", "dark"]) {
                    for (const motion of ["no-preference", "reduce"]) {
                        const r = await firstTap(browser, tree, w, scheme, motion);
                        rows.push(r);
                        log(`tap ${L} ${w} ${scheme} ${motion}: toggled ${r.toggled}, still folded ${r.folded}`);
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
}
