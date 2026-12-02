// probe.mjs <engine> <out.json> [--only grow,shrink,rest,rm,zoom]
//
// The critic's witnesses (round 1), on the critic's page (tools/critic-r1/harness) built
// from 11.1.2's source (base) and from the cure (cure) by build.sh into
// trees/critic-r1-dist/{base,cure}, served to each context through page routes (no server
// process). One browser per run, a new context per cell, every page, context and the
// browser closed in a finally. Playwright's WebKit is not Safari.
//
// Every rendered frame is read from a ResizeObserver callback (after layout, before
// paint): the plate's box, the root's layout size on the morph axis, the reserved
// `--dock-expanded-px`, the morph flag, the window's size, the folded face's, the toggle's
// and each seat's box with the two panes' opacity, and the dock's measure calls
// (getComputedStyle calls whose stack names `capture`).
//
// GROW   a host change that loosens a cap on the root while the dock opens: the rail
//        (vertical, glass's 80vh cap, a box sized by the dock) from 1440x500 to 1440x900,
//        and the seat (horizontal, calc(100vw - 32px), a box sized by the dock) from
//        600x800 to 1440x800, three frames into the open. Read: the morph frames after the
//        change reserving other than the settled size, and the step at the handover.
// SHRINK the same, narrowing (1440x900 to 1440x500; 1440x800 to 600x800).
// REST   the tracker's desk dock at rest (open, then folded) while the window narrows from
//        1440 to 700 over 18 frames; then a fold or open; the rest box against a fresh page
//        at 700.
// RM     the tracker's phone dock at 390, touch, opened by a tap and folded by a tap
//        outside, Reduce Motion on and off: each element's block travel while it shows.
// ZOOM   the tracker's desk dock under an ancestor zoom of 1.25 at 1440: the measure calls
//        through an open and a fold.
import { chromium, webkit } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const [engineName, outPath, ...rest] = process.argv.slice(2);
const oi = rest.indexOf("--only");
const only = new Set((oi >= 0 ? rest[oi + 1] : "grow,shrink,rest,rm,zoom").split(","));
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "trees", "critic-r1-dist");
const TREES = (process.env.CRITIC_TREES ?? "base,cure").split(",");
const engine = engineName === "webkit" ? webkit : chromium;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const INIT = () => {
    Error.stackTraceLimit = 60;
    const M = { frames: [], rec: false, calls: 0, self: false };
    window.__M = M;
    const gcs = window.getComputedStyle;
    window.getComputedStyle = function (el, pseudo) {
        if (M.rec && !M.self && /\bcapture\b/.test(new Error().stack || "")) M.calls++;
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
                seats: [...(run?.children ?? [])].filter((c) => c.hasAttribute("data-glass-dock-seat")).map((s) => r(s)),
                calls: M.calls,
            });
        } finally {
            M.self = false;
        }
    };
    M.start = () => {
        M.frames = [];
        M.calls = 0;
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
    for (const label of TREES) {
        const root = join(DIST, label);
        await ctx.route(`http://${label}.critic.test/**`, async (route) => {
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

async function stopRead(page) {
    return page.evaluate(() => {
        window.__M.stop();
        return window.__M.frames;
    });
}

const settledAt = (page, posture) =>
    page.waitForFunction(
        (p) => {
            const el = document.querySelector(".glass-dock");
            return !!el && el.classList.contains(p) && !el.hasAttribute("data-morphing");
        },
        posture,
        { timeout: 8000 },
    );

/* The plate's extent on the morph axis. */
const extent = (f, vertical) => (f.plate ? (vertical ? f.plate[3] - f.plate[1] : f.plate[2] - f.plate[0]) : null);

/* The handover: the plate's change from the last morph frame to the first rest frame,
   against the largest change over the last four morph frames. */
function handover(frames, vertical) {
    const last = frames.map((f) => f.morph).lastIndexOf(true);
    if (last < 0 || last + 1 >= frames.length) return null;
    const step = extent(frames[last + 1], vertical) - extent(frames[last], vertical);
    let motion = 0;
    for (let i = Math.max(1, last - 3); i <= last; i++) motion = Math.max(motion, Math.abs(extent(frames[i], vertical) - extent(frames[i - 1], vertical)));
    return { step: +step.toFixed(2), lastMotion: +motion.toFixed(2), restExtent: +extent(frames[frames.length - 1], vertical).toFixed(2) };
}

/* ── grow / shrink ─────────────────────────────────────────────────────── */

async function hostChange(browser, tree, place, from, to) {
    const vertical = place === "rail";
    const ctx = await newContext(browser, { viewport: from, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=${place}&collapse=closed&expand=press`);
            await settle(page);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.evaluate(() => window.__dock.value.expand());
            await frame(page, 3);
            await page.setViewportSize(to);
            await settledAt(page, "expanded");
            await page.waitForTimeout(300);
            const frames = await stopRead(page);
            const restFrame = frames[frames.length - 1];
            const changed = frames.filter((f) => (vertical ? f.ih : f.iw) === (vertical ? to.height : to.width));
            const staleMorph = changed.filter((f) => f.morph && Math.abs(f.reserved - restFrame.size) > 1);
            return {
                witness: from.width * from.height < to.width * to.height ? "grow" : "shrink",
                tree,
                place,
                from,
                to,
                restSize: restFrame.size,
                reservedSeen: [...new Set(changed.filter((f) => f.morph).map((f) => f.reserved))],
                staleMorphFrames: staleMorph.length,
                morphFramesAfterChange: changed.filter((f) => f.morph).length,
                handover: handover(frames, vertical),
                calls: restFrame.calls,
                series: frames.map((f) => ({ t: f.t, iw: f.iw, ih: f.ih, morph: f.morph, size: f.size, reserved: f.reserved, extent: extent(f, vertical) })),
            };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── rest ─────────────────────────────────────────────────────────────── */

async function restResize(browser, tree, collapse) {
    const ctx = await newContext(browser, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=tracker&desk=1&collapse=${collapse}`);
            await settle(page);
            await page.mouse.move(700, 100);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            for (let i = 1; i <= 18; i++) {
                await page.setViewportSize({ width: Math.round(1440 - ((1440 - 700) * i) / 18), height: 900 });
                await frame(page, 1);
            }
            await page.waitForTimeout(400);
            const during = await stopRead(page);
            // A steady row: the plate's centre must stay at the viewport's centre, and its
            // extent may not grow while the window narrows.
            let drift = 0;
            let growth = 0;
            for (let i = 1; i < during.length; i++) {
                const f = during[i];
                const p = during[i - 1];
                if (!f.plate || !p.plate) continue;
                drift = Math.max(drift, Math.abs((f.plate[0] + f.plate[2]) / 2 - f.iw / 2));
                if (f.iw < p.iw) growth = Math.max(growth, extent(f) - extent(p));
            }
            // Then the other posture, and back.
            const atRest = async () =>
                page.evaluate(() => {
                    const b = document.querySelector(".glass-dock .dock-plate").getBoundingClientRect();
                    return [b.left, b.right].map((v) => Math.round(v * 100) / 100);
                });
            const restA = await atRest();
            await page.evaluate(() => window.__M.start());
            if (collapse === "open") await page.evaluate(() => window.__dock.value.collapse());
            else await page.evaluate(() => window.__dock.value.expand());
            await settledAt(page, collapse === "open" ? "collapsed" : "expanded");
            await page.waitForTimeout(300);
            const morph = await stopRead(page);
            const restB = await atRest();
            return { witness: "rest", tree, collapse, drift: +drift.toFixed(2), growth: +growth.toFixed(2), restA, restB, handover: handover(morph, false), calls: during[during.length - 1]?.calls ?? 0 };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

async function freshRest(browser, tree) {
    const ctx = await newContext(browser, { viewport: { width: 700, height: 900 }, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            const out = {};
            for (const collapse of ["open", "closed"]) {
                await page.goto(`http://${tree}.critic.test/?place=tracker&desk=1&collapse=${collapse}`);
                await settle(page);
                await page.mouse.move(350, 100);
                await page.waitForTimeout(200);
                out[collapse] = await page.evaluate(() => {
                    const b = document.querySelector(".glass-dock .dock-plate").getBoundingClientRect();
                    return [b.left, b.right].map((v) => Math.round(v * 100) / 100);
                });
            }
            return { witness: "fresh", tree, ...out };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── reduced motion ───────────────────────────────────────────────────── */

function travel(frames) {
    const keys = {};
    const add = (k, b) => {
        if (!b) return;
        (keys[k] ??= []).push(b);
    };
    for (const f of frames) {
        add("plate", f.plate);
        add("toggle", f.toggle);
        if ((f.so ?? 0) > 0.02) add("face", f.face);
        if ((f.fo ?? 0) > 0.02) f.seats.forEach((s, i) => add(`seat${i}`, s));
    }
    const out = {};
    for (const [k, list] of Object.entries(keys)) {
        const tops = list.map((b) => b[1]);
        const bottoms = list.map((b) => b[3]);
        out[k] = +Math.max(Math.max(...tops) - Math.min(...tops), Math.max(...bottoms) - Math.min(...bottoms)).toFixed(2);
    }
    return out;
}

async function reducedMotion(browser, tree, motion, w) {
    const ctx = await newContext(browser, {
        viewport: { width: w, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        reducedMotion: motion,
    });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=tracker&collapse=closed`);
            await settle(page);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            const face = await page.evaluate(() => {
                const b = document.querySelector(".glass-dock .dock-layer--summary").getBoundingClientRect();
                return { x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 };
            });
            await page.touchscreen.tap(face.x, face.y);
            await settledAt(page, "expanded");
            await page.waitForTimeout(400);
            const open = await stopRead(page);
            await page.evaluate(() => window.__M.start());
            await frame(page, 2);
            await page.touchscreen.tap(6, 200);
            await settledAt(page, "collapsed");
            await page.waitForTimeout(400);
            const fold = await stopRead(page);
            return { witness: "rm", tree, motion, w, open: travel(open), fold: travel(fold), openFrames: open.length, foldFrames: fold.length };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── zoom ─────────────────────────────────────────────────────────────── */

async function zoomCalls(browser, tree, zoom) {
    const ctx = await newContext(browser, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=tracker&desk=1&collapse=closed&expand=press${zoom ? `&zoom=${zoom}` : ""}`);
            await settle(page);
            const out = {};
            for (const [name, call, posture] of [
                ["open", "expand", "expanded"],
                ["fold", "collapse", "collapsed"],
            ]) {
                await page.evaluate(() => window.__M.start());
                await frame(page, 2);
                await page.evaluate((c) => window.__dock.value[c](), call);
                await settledAt(page, posture);
                await page.waitForTimeout(300);
                const frames = await stopRead(page);
                const morphFrames = frames.filter((f) => f.morph);
                // Measure calls made while the morph flag was set, past the arm's own.
                let inMorph = 0;
                for (let i = 1; i < frames.length; i++) if (frames[i].morph && frames[i - 1].morph) inMorph += frames[i].calls - frames[i - 1].calls;
                out[name] = { frames: morphFrames.length, callsTotal: frames[frames.length - 1].calls, callsInMorph: inMorph, handover: handover(frames, false) };
            }
            return { witness: "zoom", tree, zoom: zoom ?? 1, ...out };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── toolbar: the viewport's height steps 50 px over 18 frames under the tracker's
   phone dock, at rest folded, at rest open, opening from a tap at the fourth step and
   folding from a tap outside at the fourth step; the measure calls per frame, and the
   largest vertical step of the plate against the frame's change of innerHeight. ── */

async function toolbar(browser, tree, w, motion, kind) {
    const H = { 390: 844, 430: 932 }[w];
    const ctx = await newContext(browser, { viewport: { width: w, height: H }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: motion });
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`http://${tree}.critic.test/?place=tracker&collapse=${kind === "rest-open" || kind === "fold" ? "open" : "closed"}`);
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
            for (let i = 1; i < frames.length; i++) {
                const f = frames[i];
                const p = frames[i - 1];
                if (f.ih !== p.ih && f.calls > p.calls) framesWithCalls++;
                if (!f.plate || !p.plate) continue;
                const dy = f.plate[3] - p.plate[3];
                over = Math.max(over, Math.abs(dy) - Math.abs(f.ih - p.ih));
            }
            const resizeFrames = frames.filter((f, i) => i > 0 && f.ih !== frames[i - 1].ih).length;
            return { witness: "toolbar", tree, w, motion, kind, resizeFrames, framesWithCalls, calls: frames[frames.length - 1].calls, worstOver: +over.toFixed(2), endExpanded: frames[frames.length - 1].exp };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── tap: a fresh page, the dock folded, the page scrolled, and the first touch a tap on
   the persistent dark-mode toggle. ── */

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
            return { witness: "tap", tree, w, scheme, motion, toggled: before !== after.dark, folded: after.folded };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── main ─────────────────────────────────────────────────────────────── */

const browser = await engine.launch({ headless: true });
const rows = [];
const log = (s) => console.log(`[${new Date().toISOString().slice(11, 19)}] ${s}`);
try {
    rows.push({ witness: "meta", engine: engineName, version: browser.version() });
    log(`${engineName} ${browser.version()}`);
    for (const tree of TREES) {
        if (only.has("grow")) {
            for (const [place, from, to] of [
                ["rail", { width: 1440, height: 500 }, { width: 1440, height: 900 }],
                ["seat", { width: 600, height: 800 }, { width: 1440, height: 800 }],
            ]) {
                const r = await hostChange(browser, tree, place, from, to);
                rows.push(r);
                log(`grow ${tree} ${place}: rest ${r.restSize}, reserved after the change ${JSON.stringify(r.reservedSeen)}, stale morph frames ${r.staleMorphFrames}/${r.morphFramesAfterChange}, handover ${JSON.stringify(r.handover)}, calls ${r.calls}`);
            }
        }
        if (only.has("shrink")) {
            for (const [place, from, to] of [
                ["rail", { width: 1440, height: 900 }, { width: 1440, height: 500 }],
                ["seat", { width: 1440, height: 800 }, { width: 600, height: 800 }],
            ]) {
                const r = await hostChange(browser, tree, place, from, to);
                rows.push(r);
                log(`shrink ${tree} ${place}: rest ${r.restSize}, reserved after the change ${JSON.stringify(r.reservedSeen)}, stale morph frames ${r.staleMorphFrames}/${r.morphFramesAfterChange}, handover ${JSON.stringify(r.handover)}, calls ${r.calls}`);
            }
        }
        if (only.has("rest")) {
            for (const collapse of ["open", "closed"]) {
                const r = await restResize(browser, tree, collapse);
                rows.push(r);
                log(`rest ${tree} ${collapse}: drift ${r.drift}, growth ${r.growth}, rest after resize ${JSON.stringify(r.restA)}, after the ${collapse === "open" ? "fold" : "open"} ${JSON.stringify(r.restB)}, handover ${JSON.stringify(r.handover)}, measure calls during the resize ${r.calls}`);
            }
            const f = await freshRest(browser, tree);
            rows.push(f);
            log(`fresh ${tree} at 700: open ${JSON.stringify(f.open)}, folded ${JSON.stringify(f.closed)}`);
        }
        if (only.has("rm")) {
            for (const w of [390, 430]) {
                for (const motion of ["reduce", "no-preference"]) {
                    const r = await reducedMotion(browser, tree, motion, w);
                    rows.push(r);
                    log(`rm ${tree} ${w} ${motion}: open ${JSON.stringify(r.open)} | fold ${JSON.stringify(r.fold)}`);
                }
            }
        }
        if (only.has("toolbar")) {
            for (const w of [390, 430]) {
                for (const motion of ["no-preference", "reduce"]) {
                    const cells = [];
                    for (const kind of ["rest-folded", "rest-open", "open", "fold"]) cells.push(await toolbar(browser, tree, w, motion, kind));
                    rows.push(...cells);
                    log(`toolbar ${tree} ${w} ${motion}: ${cells.map((r) => `${r.kind} ${r.framesWithCalls}/${r.resizeFrames} frames measured (${r.calls} calls), over ${r.worstOver}, ends ${r.endExpanded ? "open" : "folded"}`).join("; ")}`);
                }
            }
        }
        if (only.has("tap")) {
            const cells = [];
            for (const w of [390, 430]) for (const scheme of ["light", "dark"]) for (const motion of ["no-preference", "reduce"]) cells.push(await firstTap(browser, tree, w, scheme, motion));
            rows.push(...cells);
            log(`tap ${tree}: ${cells.filter((r) => r.toggled && r.folded).length}/${cells.length} toggled on the first touch with the dock still folded`);
        }
        if (only.has("zoom")) {
            for (const zoom of [null, "1.25"]) {
                const r = await zoomCalls(browser, tree, zoom);
                rows.push(r);
                log(`zoom ${tree} ${r.zoom}: open ${JSON.stringify(r.open)} | fold ${JSON.stringify(r.fold)}`);
            }
        }
    }
} finally {
    await browser.close();
    await writeFile(outPath, JSON.stringify(rows, null, 1));
}
