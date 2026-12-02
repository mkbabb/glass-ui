// probe.mjs <engine> <out.json> <tree>[,<tree>...] [--only resize,tap,run,end] [--widths 390,430]
//
// The dock-safari witnesses, run against one or more builds of the witness page
// (tools/harness, built into trees/<tree>/dist-safari by tools/build-tree.sh and served to
// each context through page routes by tools/serve.mjs, with no server process). One browser
// for the whole run; a new context per cell, closed in a finally, and the browser closed
// in a finally. Playwright's WebKit is not Safari: it has no toolbar, no collapsed-
// toolbar tap zone and no safe-area inset. Each witness reproduces the page's side only.
//
// RESIZE. A fixed bottom dock (the tracker's placement and the demo's) whose viewport
// height steps down by 50 px over 18 frames (page.setViewportSize once per frame, about
// 300 ms at 60 Hz), with the dock at rest folded, at rest open, opening from a tap on its
// folded face at the fourth step, and folding from a tap outside at the fourth step; the
// open and the fold are also run with no resize, as the control. Every frame the plate's,
// the toggle's, the folded face's and the seats' boxes are read (lib.mjs), and every
// layout read a window resize listener makes is counted.
//
// TAP. A fresh page, the dock folded (mounted folded, or the tracker's open mount left
// to fold on its idle window), the page scrolled, and the first touch on the page a tap
// on the persistent dark-mode toggle: the scheme must flip and the dock stay folded.
//
// RUN. The tracker's phone face (NavDock.vue as of 16:05): the eight sections as icon
// seats with no More menu, open, read for its port (overflow, snap, touch-action,
// data-run-fits), then panned sideways (a CDP touch drag in Chromium, a scrollBy from
// script in WebKit, whose mobile mode in Playwright has no touch drag and no wheel) and
// read again. With `cur=checklist`, the last section current: mounted folded, opened by a
// tap on its face, and read for whether the current seat shows.
//
// CENTRE. The folded face at rest in its pill, with the tracker's 14 / 10 px padding, a
// symmetric 12 px and none: where glass puts the face between the plate's start and the
// separator.
//
// END. No resize: the tracker's placement opened and folded at 1440 (the desk face, a
// mouse, hover to open and a press on the page to fold) and at 390 (the phone face, touch,
// a tap on the folded face and a tap on the page). The last 12 frames of each morph are
// read for a reversal or a step at the handover (lib.mjs analyseEnd), and the whole morph
// for any up-and-down travel and any change in a seat's, the folded face's or the toggle's
// size (analyseWhole). The folded face's centring in its pill is read at rest first
// (analyseCentre).
//
// Run (from tools/, after tools/build-tree.sh for each tree):
//   Chromium: ~/.claude/guard/guarded --timeout 60 -- node probe.mjs chromium ../readings/x.json base,cure
//   WebKit:   ~/.claude/guard/guarded --exclusive webkit --timeout 60 -- node probe.mjs webkit ../readings/x.json base,cure
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { INIT, TOL, analyseCentre, analyseEnd, analyseResize, analyseWhole, boxOf, center, frame, morphSegments } from "./lib.mjs";
import { routeTree } from "./serve.mjs";

const [engineName, outPath, targetsArg, ...rest] = process.argv.slice(2);
const opt = (name, dflt) => {
    const i = rest.indexOf(`--${name}`);
    return i >= 0 ? rest[i + 1] : dflt;
};
const only = new Set(opt("only", "resize,tap,run,end,centre").split(","));
const widths = opt("widths", "390,430").split(",").map(Number);
const TREES = join(dirname(fileURLToPath(import.meta.url)), "..", "trees");
const targets = targetsArg.split(",").map((label) => ({ label, tree: join(TREES, label), url: `http://${label}.dock.test` }));
const engine = engineName === "webkit" ? webkit : chromium;
const HEIGHT = { 390: 844, 430: 932, 1440: 900 };
const STEPS = 18;
const DROP = 50;

async function settle(page) {
    await page.waitForSelector(".glass-dock");
    await page.evaluate(() => document.fonts.ready);
    await frame(page, 3);
    await page.waitForFunction(() => !document.querySelector(".glass-dock")?.hasAttribute("data-morphing"));
    await page.waitForTimeout(300);
}

async function scrollPage(page) {
    await page.evaluate(() => {
        const scroller = document.querySelector(".sh-scroller");
        if (scroller) scroller.scrollTop = 300;
        else window.scrollTo(0, 300);
    });
    await frame(page, 2);
}

function cellOptions(w, scheme, motion, touch = true) {
    return {
        viewport: { width: w, height: HEIGHT[w] },
        deviceScaleFactor: touch ? 3 : 2,
        isMobile: touch,
        hasTouch: touch,
        colorScheme: scheme,
        reducedMotion: motion,
    };
}

async function newContext(browser, options) {
    const ctx = await browser.newContext(options);
    await ctx.addInitScript(INIT);
    for (const t of targets) await routeTree(ctx, t.label, t.tree);
    return ctx;
}

/* ── resize ───────────────────────────────────────────────────────────── */

async function resizePhase(page, w, kind, resize) {
    const H0 = HEIGHT[w];
    await page.evaluate(() => window.__M.start());
    await frame(page, 3);
    for (let i = 0; i < STEPS + 6; i++) {
        if (resize && i < STEPS) {
            await page.setViewportSize({ width: w, height: H0 - Math.round((DROP * (i + 1)) / STEPS) });
        }
        if (i === 3 && kind === "open") {
            const c = center(await boxOf(page, ".glass-dock .dock-layer--summary"));
            if (c) await page.touchscreen.tap(c.x, c.y);
        }
        if (i === 3 && kind === "fold") await page.touchscreen.tap(4, 120);
        await frame(page, 1);
    }
    await page.waitForTimeout(700);
    const data = await page.evaluate(() => {
        window.__M.stop();
        return {
            frames: window.__M.frames,
            exp: document.querySelector(".glass-dock")?.classList.contains("expanded"),
        };
    });
    if (resize) await page.setViewportSize({ width: w, height: H0 });
    return data;
}

async function runResize(browser, target, w, scheme, motion, place) {
    const rows = [];
    const phases = [
        ["rest-folded", "closed", "rest", true],
        ["rest-open", "open", "rest", true],
        ["open", "closed", "open", true],
        ["fold", "open", "fold", true],
        ["open-control", "closed", "open", false],
        ["fold-control", "open", "fold", false],
    ];
    const ctx = await newContext(browser, cellOptions(w, scheme, motion));
    try {
        for (const [name, collapse, kind, resize] of phases) {
            const page = await ctx.newPage();
            try {
                await page.goto(`${target.url}/?place=${place}&collapse=${collapse}`);
                await settle(page);
                await scrollPage(page);
                const data = await resizePhase(page, w, kind, resize);
                rows.push({
                    witness: "resize",
                    target: target.label,
                    w,
                    scheme,
                    motion,
                    place,
                    phase: name,
                    endExpanded: data.exp,
                    ...analyseResize(data.frames, kind !== "rest"),
                    series: data.frames,
                });
            } finally {
                await page.close();
            }
        }
    } finally {
        await ctx.close();
    }
    return rows;
}

/* ── tap ──────────────────────────────────────────────────────────────── */

async function runTap(browser, target, w, scheme, motion, place, collapse) {
    const ctx = await newContext(browser, cellOptions(w, scheme, motion));
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`${target.url}/?place=${place}&collapse=${collapse}`);
            await settle(page);
            if (collapse === "open") {
                await page.waitForFunction(
                    () => {
                        const d = document.querySelector(".glass-dock");
                        return d?.classList.contains("collapsed") && !d.hasAttribute("data-morphing");
                    },
                    undefined,
                    { timeout: 12000 },
                );
                await page.waitForTimeout(300);
            }
            await scrollPage(page);
            const before = await page.evaluate(() => ({
                dark: document.documentElement.classList.contains("dark"),
                folded: document.querySelector(".glass-dock")?.classList.contains("collapsed"),
                coarse: matchMedia("(pointer: coarse)").matches,
                hoverNone: matchMedia("(hover: none)").matches,
                events: window.__M.events.length,
            }));
            const c = center(await boxOf(page, ".glass-dock .dark-mode-toggle-button"));
            await page.touchscreen.tap(c.x, c.y);
            await page.waitForTimeout(600);
            const after = await page.evaluate(() => ({
                dark: document.documentElement.classList.contains("dark"),
                folded: document.querySelector(".glass-dock")?.classList.contains("collapsed"),
                events: window.__M.events,
            }));
            return {
                witness: "tap",
                target: target.label,
                w,
                scheme,
                motion,
                place,
                collapse,
                coarse: before.coarse,
                hoverNone: before.hoverNone,
                foldedBefore: before.folded,
                eventsBefore: before.events,
                toggled: before.dark !== after.dark,
                foldedAfter: after.folded,
                pass: before.folded && before.dark !== after.dark && after.folded,
                events: after.events,
            };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── run ──────────────────────────────────────────────────────────────── */

async function runWide(browser, target, w, pitches, cur) {
    const ctx = await newContext(browser, cellOptions(w, "light", "no-preference"));
    try {
        const page = await ctx.newPage();
        try {
            if (cur) {
                await page.goto(`${target.url}/?place=tracker&collapse=closed&cur=${cur}`);
                await settle(page);
                const c = center(await boxOf(page, ".glass-dock .dock-layer--summary"));
                await page.touchscreen.tap(c.x, c.y);
                await page.waitForTimeout(900);
                await page.waitForFunction(() => !document.querySelector(".glass-dock")?.hasAttribute("data-morphing"));
            } else {
                await page.goto(`${target.url}/?place=tracker&collapse=open${pitches ? `&pitches=${pitches}` : ""}`);
                await settle(page);
            }
            const read = () =>
                page.evaluate(() => {
                    const root = document.querySelector(".glass-dock");
                    const run = root.querySelector(".dock-run");
                    const cs = getComputedStyle(run);
                    const seats = [...run.children].filter((c) => c.hasAttribute("data-glass-dock-seat"));
                    const cur = seats.find((s) => s.getAttribute("aria-current") === "page");
                    const p = run.getBoundingClientRect();
                    const b = (el) => {
                        const r = el.getBoundingClientRect();
                        return [r.left, r.right].map((v) => Math.round(v * 10) / 10);
                    };
                    return {
                        coarse: matchMedia("(pointer: coarse)").matches,
                        host: root.parentElement.clientWidth,
                        root: Math.round(root.getBoundingClientRect().width * 10) / 10,
                        port: run.clientWidth,
                        span: run.scrollWidth,
                        scrollLeft: Math.round(run.scrollLeft * 10) / 10,
                        overflowX: cs.overflowX,
                        snap: cs.scrollSnapType,
                        touchAction: cs.touchAction,
                        fits: root.hasAttribute("data-run-fits"),
                        seatWidths: seats.map((s) => s.offsetWidth),
                        currentWidth: cur?.offsetWidth ?? null,
                        pitch: getComputedStyle(root).getPropertyValue("--dock-pitch").trim(),
                        visible: seats.filter((s) => {
                            const r = s.getBoundingClientRect();
                            return r.left >= p.left - 0.5 && r.right <= p.right + 0.5;
                        }).length,
                        cut: seats.filter((s) => {
                            const r = s.getBoundingClientRect();
                            return r.right > p.left + 0.5 && r.left < p.right - 0.5 && (r.left < p.left - 0.5 || r.right > p.right + 0.5);
                        }).length,
                        toggle: b(root.querySelector(".dark-mode-toggle-button")),
                        plate: b(root.querySelector(".dock-plate")),
                        expanded: root.classList.contains("expanded"),
                        currentId: cur?.getAttribute("data-seat") ?? null,
                        currentInPort: cur
                            ? (() => {
                                  const r = cur.getBoundingClientRect();
                                  return r.left >= p.left - 0.5 && r.right <= p.right + 0.5;
                              })()
                            : null,
                        currentBox: cur ? b(cur) : null,
                        portBox: [p.left, p.right].map((v) => Math.round(v * 10) / 10),
                    };
                });
            const restRead = await read();
            const runBox = await boxOf(page, ".glass-dock .dock-run");
            const y = (runBox[1] + runBox[3]) / 2;
            const x0 = runBox[2] - 30;
            const x1 = runBox[0] + 60;
            let how = "";
            if (engineName === "chromium") {
                const cdp = await ctx.newCDPSession(page);
                const point = (x) => [{ x, y, id: 1 }];
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(x0) });
                const n = 12;
                for (let i = 1; i <= n; i++) {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(x0 + ((x1 - x0) * i) / n) });
                    await frame(page, 1);
                }
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await cdp.detach();
                how = "cdp touch drag";
            } else {
                // Playwright's mobile WebKit has no touch drag and no wheel: the run is
                // scrolled from script by the drag's distance, and the engine's snap
                // places it.
                await page.evaluate((dx) => {
                    const run = document.querySelector(".glass-dock .dock-run");
                    run.scrollBy({ left: dx, behavior: "instant" });
                }, x0 - x1);
                how = "scrollBy from script (no touch drag in Playwright WebKit)";
            }
            await page.waitForTimeout(1200);
            const panned = await read();
            const tapC = center(await boxOf(page, ".glass-dock .dark-mode-toggle-button"));
            const darkBefore = await page.evaluate(() => document.documentElement.classList.contains("dark"));
            await page.touchscreen.tap(tapC.x, tapC.y);
            await page.waitForTimeout(400);
            const darkAfter = await page.evaluate(() => document.documentElement.classList.contains("dark"));
            return { witness: "run", target: target.label, w, pitches: pitches ?? "sill", cur: cur ?? "today", how, rest: restRead, panned, toggleAfterPan: darkBefore !== darkAfter };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── centre ───────────────────────────────────────────────────────────── */

async function runCentre(browser, target, w, scheme, pad) {
    const desk = w >= 768;
    const ctx = await newContext(browser, cellOptions(w, scheme, "no-preference", !desk));
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`${target.url}/?place=tracker&collapse=closed${desk ? "&desk=1" : ""}${pad ? `&pad=${encodeURIComponent(pad)}` : ""}`);
            await settle(page);
            const centreRead = await page.evaluate(() => window.__M.centre());
            return { witness: "centre", target: target.label, w, scheme, pad: pad ?? "tracker", centre: analyseCentre(centreRead), centreRead };
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* ── end ──────────────────────────────────────────────────────────────── */

async function runEnd(browser, target, w, scheme, motion) {
    const desk = w >= 768;
    const ctx = await newContext(browser, cellOptions(w, scheme, motion, !desk));
    try {
        const page = await ctx.newPage();
        try {
            await page.goto(`${target.url}/?place=tracker&collapse=closed${desk ? "&desk=1" : ""}`);
            await settle(page);
            await scrollPage(page);
            const centreRead = await page.evaluate(() => window.__M.centre());
            await page.evaluate(() => window.__M.start());
            await frame(page, 3);
            const c = center(await boxOf(page, ".glass-dock .dock-layer--summary"));
            if (desk) await page.mouse.move(c.x, c.y, { steps: 2 });
            else await page.touchscreen.tap(c.x, c.y);
            await page.waitForTimeout(900);
            if (desk) await page.mouse.click(8, 300);
            else await page.touchscreen.tap(4, 200);
            await page.waitForTimeout(900);
            const frames = await page.evaluate(() => {
                window.__M.stop();
                return window.__M.frames;
            });
            const segs = morphSegments(frames).map((seg) => ({ ...analyseEnd(frames, seg), whole: analyseWhole(frames, seg) }));
            return { witness: "end", target: target.label, w, scheme, motion, centre: analyseCentre(centreRead), centreRead, morphs: segs, series: frames };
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
const stamp = () => new Date().toISOString().slice(11, 19);
try {
    const version = browser.version();
    console.log(`[${stamp()}] ${engineName} ${version}`);
    rows.push({ witness: "meta", engine: engineName, version, steps: STEPS, drop: DROP, tol: TOL });
    for (const w of widths) {
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["no-preference", "reduce"]) {
                for (const target of targets) {
                    if (only.has("resize") && w < 768) {
                        for (const place of ["tracker", "demo"]) {
                            const r = await runResize(browser, target, w, scheme, motion, place);
                            rows.push(...r);
                            console.log(
                                `[${stamp()}] resize ${target.label} ${w} ${scheme} ${motion} ${place}: ` +
                                    r
                                        .map((x) => `${x.phase} rev ${x.reversals}/${x.hReversals} over ${x.oversteps} reads ${x.readFrames}f/${x.resizeReads} capture ${x.captureCalls}`)
                                        .join("; "),
                            );
                        }
                    }
                    if (only.has("tap") && w < 768) {
                        for (const [place, collapse] of [
                            ["tracker", "open"],
                            ["tracker", "closed"],
                            ["demo", "closed"],
                        ]) {
                            const r = await runTap(browser, target, w, scheme, motion, place, collapse);
                            rows.push(r);
                            console.log(
                                `[${stamp()}] tap ${target.label} ${w} ${scheme} ${motion} ${place}/${collapse}: ` +
                                    `${r.pass ? "PASS" : "FAIL"} toggled ${r.toggled} folded ${r.foldedBefore}->${r.foldedAfter} coarse ${r.coarse}`,
                            );
                        }
                    }
                    if (only.has("end")) {
                        const r = await runEnd(browser, target, w, scheme, motion);
                        rows.push(r);
                        const cr = r.centre;
                        console.log(
                            `[${stamp()}] end ${target.label} ${w} ${scheme} ${motion}: ` +
                                (r.morphs.length
                                    ? r.morphs.map((m) => `${m.kind} ${m.frames}f ${m.ms}ms y ${m.whole.worstY} scale ${m.whole.worstScale} overlap ${m.whole.overlap} faults ${m.faults.length}${m.faults.length ? " " + JSON.stringify(m.faults.slice(0, 3)) : ""}`).join("; ")
                                    : "no morph frames") +
                                (cr ? ` | folded: pads ${cr.padStart}/${cr.padEnd}, icon+label ${cr.groupOffPlate} px off the pill's centre, ${cr.groupOffFace} off its face's, ${cr.groupOffRegion} off the summary's region` : ""),
                        );
                    }
                }
            }
        }
        if (only.has("run") && w < 768) {
            for (const target of targets) {
                for (const [pitches, cur] of [[null, null], ["3", null], [null, "checklist"]]) {
                    const r = await runWide(browser, target, w, pitches, cur);
                    rows.push(r);
                    console.log(
                        `[${stamp()}] run ${target.label} ${w} pitches ${r.pitches} cur ${r.cur}: open ${r.rest.expanded} port ${r.rest.port} span ${r.rest.span} ` +
                            `overflow ${r.rest.overflowX} snap ${r.rest.snap} fits ${r.rest.fits} scroll ${r.rest.scrollLeft}->${r.panned.scrollLeft} ` +
                            `toggle ${r.rest.toggle}->${r.panned.toggle} current ${r.rest.currentId} ${r.rest.currentWidth}px in port ${r.rest.currentInPort} ` +
                            `visible ${r.rest.visible}/${r.rest.seatWidths.length} cut ${r.rest.cut} toggle after pan ${r.toggleAfterPan}`,
                    );
                }
            }
        }
        if (only.has("centre")) {
            for (const target of targets) {
                for (const pad of [null, "0.75rem", "0px"]) {
                    const r = await runCentre(browser, target, w, "light", pad);
                    rows.push(r);
                    const cr = r.centre;
                    console.log(
                        `[${stamp()}] centre ${target.label} ${w} pad ${r.pad}: ` +
                            (cr ? `face from the plate's start ${cr.faceFromStart}, to the separator ${cr.faceToSeparator}; icon+label ${cr.groupOffRegion} off the region's centre, ${cr.groupOffPlate} off the pill's` : "no read"),
                    );
                }
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(outPath, JSON.stringify(rows));
    console.log(`[${stamp()}] wrote ${outPath} (${rows.length} rows)`);
}
