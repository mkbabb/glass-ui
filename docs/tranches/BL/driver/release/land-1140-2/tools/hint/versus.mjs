// The hints and strips lane's probe, copied for the 11.4.0 landing, part 2: LANE is this
// folder, its builds are trees/hint-dist-<build> and its readings readings/hint/.
// versus.mjs --engine chromium|webkit --label <name> [--cells paintdir,raildir,bridgedir,docktap]
//   [--pairs cure:stack,cure-r1:stack,gate:shape] [--rails cure,cure-r1,gate]
//   [--bridges base,cure,cure-r1,gate] [--docks base,cure,gate] [--dirs ltr,rtl,css]
// `--dirs` names the directions paintdir and raildir read: ltr, rtl (a `dir` attribute)
// and css (rtl by a CSS `direction`, no `dir` anywhere; round 3).
// The lane's round-2 witness across builds and both directions. It serves each
// trees/dist-<build> from this process (tools/serve.mjs), opens one browser, and a context
// per page, each closed in `finally`; the browser and the servers close in `finally`.
// Writes readings/versus-<label>-<engine>.json; each cell carries its own verdict.
//   paintdir   a strip in each direction (the solid strip, and eight labelled tabs with the
//              first or the last chosen), at the start, midway and at the end of its pan,
//              fine and coarse, light and dark: each subject's pixels against its
//              reference's (the stack, which has no port and no mask, or the corners
//              lane's tree for the gate), by column. Green when no tab moves, every
//              column that differs (by more than 16 of 255) lies in the ramp of an end
//              that hides tabs (the ramp's width and 2 px), and on the solid strip each
//              such end shows its feather. Under rtl the start is the right. Over the
//              indicator a difference up to 40 is the frost (the masked port is a
//              backdrop root, so the indicator samples the port, not the track: the
//              landing's recorded cost); it is reported as `frost`, not judged.
//   raildir    useStripOverflow on the README's rail in each direction: pan(3), pan(3),
//              pan(-3) from rest; ltr scrolls to 384, 768, 384 and rtl to -384, -768,
//              -384; the ends; the public return's keys
//   bridgedir  a capped hint on each side of its trigger, the document in each direction:
//              the gap between them is the hint's (a point there hits its popper wrapper)
//   docktap    a coarse pointer on a phone: taps on a GlassDock's folded face and seats,
//              each the trigger of a Tooltip (keyframes.js's dock, without its gate),
//              light and dark. Green when no hint is open at any frame read in the 1.5 s
//              after each tap, and the control reads one: after the taps a mouse moved
//              onto a seat opens its hint, so the reader sees a hint when one opens
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs"; // the landing's copy

const HERE = dirname(fileURLToPath(import.meta.url));
const LANE = resolve(HERE, "../..");
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const opt = {
    engine: "chromium",
    label: "r2",
    cells: "paintdir,raildir,bridgedir,docktap",
    pairs: "cure:stack,cure-r1:stack,gate:shape",
    rails: "cure,cure-r1,gate",
    bridges: "base,cure,cure-r1,gate",
    docks: "base,cure,gate",
    dirs: "ltr,rtl",
};
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = new Set(opt.cells.split(","));
const PAIRS = opt.pairs.split(",").map((p) => p.split(":"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { label: opt.label, engine: opt.engine, at: new Date().toString(), cells: {} };

const builds = new Set();
if (CELLS.has("paintdir")) for (const [a, b] of PAIRS) builds.add(a).add(b);
if (CELLS.has("raildir")) for (const b of opt.rails.split(",")) builds.add(b);
if (CELLS.has("bridgedir")) for (const b of opt.bridges.split(",")) builds.add(b);
if (CELLS.has("docktap")) for (const b of opt.docks.split(",")) builds.add(b);

const servers = {};
let browser;
try {
    for (const b of builds) servers[b] = await serve(join(LANE, `trees/hint-dist-${b}`));
    const url = (b, q) => `http://127.0.0.1:${servers[b].address().port}/?${q}`;
    browser = await pw[opt.engine].launch({ headless: true });

    async function withPage(b, q, ctxOpt, fn) {
        const coarse = ctxOpt.pointer === "coarse";
        const ctx = await browser.newContext({
            viewport: ctxOpt.viewport ?? { width: 900, height: 640 },
            deviceScaleFactor: 1,
            colorScheme: ctxOpt.scheme ?? "light",
            reducedMotion: ctxOpt.motion ?? "reduce",
            hasTouch: coarse,
            isMobile: coarse,
        });
        try {
            const page = await ctx.newPage();
            await page.goto(url(b, `${q}&scheme=${ctxOpt.scheme ?? "light"}`));
            await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 30000 });
            return await fn(page);
        } finally {
            await ctx.close();
        }
    }

    // ── paintdir ───────────────────────────────────────────────────────────────────
    if (CELLS.has("paintdir")) {
        const WHICH = opt.dirs.split(",").flatMap((d) => [`paint-${d}`, `first-${d}`, `last-${d}`]);
        const STATES = ["start", "mid", "end"];
        const M = 6;
        const res = {};
        for (const scheme of ["light", "dark"]) {
            for (const pointer of ["fine", "coarse"]) {
                const key = `${scheme}/${pointer}`;
                const shots = {};
                for (const b of new Set(PAIRS.flat())) {
                    shots[b] = {};
                    for (const which of WHICH) {
                        shots[b][which] = await withPage(b, `c=dir&which=${which}`, { scheme, pointer }, async (page) => {
                            const states = {};
                            for (const state of STATES) {
                                await page.evaluate((state) => {
                                    const t = document.querySelector('[data-testid="box"] .segmented-tabs');
                                    t.style.scrollBehavior = "auto";
                                    const max = t.scrollWidth - t.clientWidth;
                                    const rtl = getComputedStyle(t).direction === "rtl";
                                    const to = state === "start" ? 0 : state === "end" ? max : Math.round(max / 2);
                                    t.scrollLeft = rtl ? -to : to;
                                }, state);
                                await sleep(400);
                                const meta = await page.evaluate(() => {
                                    const t = document.querySelector('[data-testid="box"] .segmented-tabs');
                                    const port = t.querySelector(".segmented-tabs__port");
                                    const r = t.getBoundingClientRect();
                                    const cs = port ? getComputedStyle(port) : null;
                                    return {
                                        rect: { x: r.x, y: r.y, w: r.width, h: r.height },
                                        dir: getComputedStyle(t).direction,
                                        overflow: t.hasAttribute("data-overflow"),
                                        scrollLeft: t.scrollLeft,
                                        max: t.scrollWidth - t.clientWidth,
                                        fade: (() => {
                                            // The ramp's width in px, read through a box sized by it.
                                            const probe = document.createElement("div");
                                            probe.style.cssText = "position:absolute;visibility:hidden;width:var(--fade-scroll-width)";
                                            t.parentElement.append(probe);
                                            const px = probe.getBoundingClientRect().width;
                                            probe.remove();
                                            return px;
                                        })(),
                                        port: port
                                            ? {
                                                  fadeStart: port.hasAttribute("data-fade-start"),
                                                  fadeEnd: port.hasAttribute("data-fade-end"),
                                                  mask: cs.maskImage || cs.webkitMaskImage,
                                                  maskPosition: cs.maskPosition || cs.webkitMaskPosition,
                                              }
                                            : null,
                                        tabs: [...t.querySelectorAll(".segmented-tab")].map((b) => {
                                            const q = b.getBoundingClientRect();
                                            return Math.round((q.x - r.x) * 10) / 10;
                                        }),
                                        ind: (() => {
                                            const q = t.querySelector(".segmented-indicator").getBoundingClientRect();
                                            return [q.x - r.x, q.right - r.x];
                                        })(),
                                    };
                                });
                                const png = await page.screenshot({
                                    clip: {
                                        x: Math.floor(meta.rect.x) - M,
                                        y: Math.floor(meta.rect.y) - M,
                                        width: Math.ceil(meta.rect.w) + 2 * M,
                                        height: Math.ceil(meta.rect.h) + 2 * M,
                                    },
                                });
                                states[state] = { meta, png: PNG.sync.read(png) };
                            }
                            return states;
                        });
                    }
                }
                for (const [subj, ref] of PAIRS) {
                    const pair = `${subj}:${ref}`;
                    res[pair] ??= {};
                    res[pair][key] = {};
                    for (const which of WHICH) {
                        res[pair][key][which] = {};
                        for (const state of STATES) {
                            const A = shots[ref][which][state];
                            const C = shots[subj][which][state];
                            const w = Math.min(A.png.width, C.png.width);
                            const h = Math.min(A.png.height, C.png.height);
                            const cols = [];
                            for (let x = 0; x < w; x++) {
                                let mx = 0;
                                for (let y = 0; y < h; y++)
                                    for (let k = 0; k < 3; k++) {
                                        const d = Math.abs(A.png.data[(y * A.png.width + x) * 4 + k] - C.png.data[(y * C.png.width + x) * 4 + k]);
                                        if (d > mx) mx = d;
                                    }
                                cols.push(mx);
                            }
                            // Which physical sides hide tabs, from the reference's scroll.
                            const g = A.meta;
                            const rtl = g.dir === "rtl";
                            const leftCut = rtl ? g.scrollLeft > -g.max + 0.5 : g.scrollLeft > 0.5;
                            const rightCut = rtl ? g.scrollLeft < -0.5 : g.scrollLeft < g.max - 0.5;
                            const W = Math.ceil(g.rect.w);
                            const ramp = g.fade + 2;
                            // Columns in track coordinates: column c is x = c - M.
                            const zone = (x) => (leftCut && x < ramp) || (rightCut && x >= W - ramp);
                            const runs = [];
                            let s0 = -1;
                            for (let c = 0; c <= w; c++) {
                                const on = c < w && cols[c] > 16;
                                if (on && s0 < 0) s0 = c;
                                if (!on && s0 >= 0) {
                                    runs.push({ from: s0 - M, to: c - 1 - M, max: Math.max(...cols.slice(s0, c)) });
                                    s0 = -1;
                                }
                            }
                            const [i0, i1] = A.meta.ind;
                            const under = (x) => x >= Math.floor(i0) - 1 && x <= Math.ceil(i1) + 1;
                            let frost = 0;
                            const outside = runs.filter((r) => {
                                for (let x = r.from; x <= r.to; x++) {
                                    if (zone(x)) continue;
                                    const v = cols[x + M];
                                    if (under(x) && v <= 40) {
                                        frost = Math.max(frost, v);
                                        continue;
                                    }
                                    return true;
                                }
                                return false;
                            });
                            const side = (a, b) => Math.max(0, ...cols.slice(Math.max(0, a + M), Math.min(w, b + M)));
                            const feather = { left: leftCut ? side(0, ramp) : null, right: rightCut ? side(W - ramp, W) : null };
                            const tabsMoved = A.meta.tabs.some((v, i) => Math.abs(v - (C.meta.tabs[i] ?? NaN)) > 0.5);
                            const solid = which.startsWith("paint");
                            const featherShown = !solid || ((!leftCut || feather.left >= 48) && (!rightCut || feather.right >= 48));
                            res[pair][key][which][state] = {
                                verdict: !tabsMoved && outside.length === 0 && featherShown ? "green" : "red",
                                tabsMoved,
                                cut: { left: leftCut, right: rightCut },
                                outside,
                                frost,
                                feather,
                                differingColumns: cols.filter((v) => v > 16).length,
                                width: W,
                                ref: { scrollLeft: g.scrollLeft, max: g.max, dir: g.dir, overflow: g.overflow },
                                subj: { scrollLeft: C.meta.scrollLeft, port: C.meta.port },
                            };
                        }
                    }
                }
            }
        }
        out.cells.paintdir = res;
    }

    // ── raildir ────────────────────────────────────────────────────────────────────
    if (CELLS.has("raildir")) {
        const res = {};
        const want = { ltr: [0, 384, 768, 384], rtl: [0, -384, -768, -384], css: [0, -384, -768, -384] };
        for (const b of opt.rails.split(",")) {
            res[b] = {};
            for (const dir of opt.dirs.split(",")) {
                res[b][dir] = await withPage(b, `c=dir&which=rail-${dir}`, { scheme: "light" }, async (page) => {
                    await page.waitForFunction(() => !!window.__dir, null, { timeout: 10000 });
                    await sleep(300);
                    const steps = [{ step: "rest", ...(await page.evaluate(() => window.__dir.read())) }];
                    for (const [name, n] of [["pan(3)", 3], ["pan(3) again", 3], ["pan(-3)", -3]]) {
                        await page.evaluate((n) => window.__dir.pan(n), n);
                        await sleep(500);
                        steps.push({ step: name, ...(await page.evaluate(() => window.__dir.read())) });
                    }
                    const lefts = steps.map((s) => Math.round(s.left));
                    const ends = steps.map((s) => [s.start, s.end]);
                    const endsOk = JSON.stringify(ends) === JSON.stringify([[false, true], [true, true], [true, true], [true, true]]);
                    const keysOk = JSON.stringify(steps[0].keys) === JSON.stringify(["end", "overflow", "pan", "start"]);
                    return {
                        verdict: lefts.every((v, i) => Math.abs(v - want[dir][i]) <= 1) && endsOk && keysOk ? "green" : "red",
                        lefts,
                        want: want[dir],
                        ends,
                        keys: steps[0].keys,
                        max: steps[0].max,
                    };
                });
            }
        }
        out.cells.raildir = res;
    }

    // ── bridgedir ──────────────────────────────────────────────────────────────────
    if (CELLS.has("bridgedir")) {
        const res = {};
        for (const b of opt.bridges.split(",")) {
            res[b] = {};
            for (const dir of ["ltr", "rtl"]) {
                res[b][dir] = await withPage(b, `c=dir&which=bridge-${dir}`, { scheme: "light", viewport: { width: 1440, height: 900 } }, async (page) => {
                    const sides = {};
                    for (const [id, hint] of [["to-left", "left"], ["to-right", "right"]]) {
                        await page.mouse.move(5, 5);
                        await sleep(300);
                        const t = await page.locator(`[data-testid="${id}"]`).boundingBox();
                        await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 4 });
                        const t0 = Date.now();
                        let open = false;
                        while (Date.now() - t0 < 2500 && !open) {
                            open = await page.evaluate((h) => /open/.test(document.querySelector(`[data-hint="${h}"]`)?.getAttribute("data-state") ?? ""), hint);
                            if (!open) await sleep(30);
                        }
                        await sleep(400);
                        sides[hint] = await page.evaluate(
                            ([h, t]) => {
                                const plate = document.querySelector(`[data-hint="${h}"]`);
                                if (!plate) return { open: false };
                                const p = plate.getBoundingClientRect();
                                const side = plate.getAttribute("data-side");
                                const x = side === "left" ? (p.right + t.x) / 2 : (t.x + t.width + p.left) / 2;
                                const y = t.y + t.height / 2;
                                const hit = document.elementFromPoint(x, y);
                                const wrapper = plate.parentElement;
                                return {
                                    open: /open/.test(plate.getAttribute("data-state") ?? ""),
                                    side,
                                    hoverable: plate.hasAttribute("data-hoverable"),
                                    docDir: getComputedStyle(document.documentElement).direction,
                                    gap: side === "left" ? t.x - p.right : p.left - (t.x + t.width),
                                    point: { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 },
                                    hit: hit ? `${hit.tagName.toLowerCase()}${hit.hasAttribute("data-reka-popper-content-wrapper") ? "[popper wrapper]" : ""}` : null,
                                    bridged: !!hit && hit === wrapper,
                                };
                            },
                            [hint, t],
                        );
                        await page.keyboard.press("Escape");
                    }
                    const ok = Object.values(sides).every((s) => s.open && s.hoverable && s.side && s.bridged);
                    return { verdict: ok ? "green" : "red", sides };
                });
            }
        }
        out.cells.bridgedir = res;
    }

    // ── docktap ────────────────────────────────────────────────────────────────────
    if (CELLS.has("docktap")) {
        const res = {};
        for (const b of opt.docks.split(",")) {
            res[b] = {};
            for (const scheme of ["light", "dark"]) {
                for (const which of ["closed", "fixed"]) {
                    res[b][`${which}/${scheme}`] = await withPage(
                        b,
                        `c=dock&which=${which}`,
                        { scheme, pointer: "coarse", viewport: { width: 390, height: 844 } },
                        async (page) => {
                            const coarse = await page.evaluate(() => matchMedia("(pointer: coarse)").matches && !matchMedia("(hover: hover)").matches);
                            const visible = (seat) =>
                                page.evaluate((seat) => {
                                    const el = document.querySelector(`[data-seat="${seat}"]`);
                                    if (!el) return false;
                                    const r = el.getBoundingClientRect();
                                    if (r.width < 4 || r.height < 4 || el.closest("[inert]")) return false;
                                    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                                    return !!hit && (hit === el || el.contains(hit));
                                }, seat);
                            // Every hint open at any frame read over `ms`.
                            const watch = (ms) =>
                                page.evaluate(async (ms) => {
                                    const seen = new Set();
                                    const t0 = performance.now();
                                    while (performance.now() - t0 < ms) {
                                        for (const el of document.querySelectorAll('[data-reveal="tooltip"]'))
                                            if (/open/.test(el.getAttribute("data-state") ?? "")) seen.add(el.getAttribute("data-hint") ?? "?");
                                        await new Promise((r) => requestAnimationFrame(r));
                                    }
                                    const a = document.activeElement;
                                    return {
                                        hints: [...seen],
                                        focus: a && a !== document.body ? a.getAttribute("data-seat") ?? a.tagName.toLowerCase() : "body",
                                        focusVisible: !!a && a !== document.body && a.matches(":focus-visible"),
                                    };
                                }, ms);
                            const tap = async (seat) => {
                                await page.locator(`[data-seat="${seat}"]`).tap();
                                return watch(1500);
                            };
                            const steps = [];
                            if (which === "closed") {
                                steps.push({ tap: "face", faceShown: await visible("face"), ...(await tap("face")), homeShown: await visible("home") });
                            }
                            for (const seat of ["home", "menu", "theme"]) {
                                let reopened = false;
                                if (!(await visible(seat)) && (await visible("face"))) {
                                    reopened = true;
                                    steps.push({ tap: "face, to open the dock again", ...(await tap("face")) });
                                }
                                if (!(await visible(seat))) {
                                    steps.push({ tap: seat, skipped: "not shown" });
                                    continue;
                                }
                                steps.push({ tap: seat, reopened, ...(await tap(seat)) });
                                if (seat === "menu") {
                                    const item = page.locator('[data-item="one"]');
                                    if (await item.count()) {
                                        await item.tap();
                                        steps.push({ tap: "the menu's item (the menu closes, focus goes back to its trigger)", ...(await watch(1500)) });
                                    }
                                }
                            }
                            const presses = await page.locator('[data-testid="presses"]').textContent();
                            const opened = steps.flatMap((s) => s.hints ?? []);
                            // The control: a mouse on a seat opens its hint on this page.
                            const seat = (await visible("home")) ? "home" : "face";
                            const box = await page.locator(`[data-seat="${seat}"]`).boundingBox();
                            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
                            const control = { seat, ...(await watch(1500)) };
                            const controlOk = control.hints.length > 0;
                            return {
                                verdict: coarse && opened.length === 0 && !steps.some((s) => s.skipped) && controlOk ? "green" : "red",
                                coarse,
                                opened,
                                presses,
                                steps,
                                control,
                            };
                        },
                    );
                }
            }
        }
        out.cells.docktap = res;
    }
} finally {
    if (browser) await browser.close();
    for (const s of Object.values(servers)) s.close();
}

// The verdicts, counted.
const tally = {};
const walk = (cell, o) => {
    if (o && typeof o === "object") {
        if (typeof o.verdict === "string") {
            tally[cell] ??= { green: 0, red: 0 };
            tally[cell][o.verdict]++;
            return;
        }
        for (const v of Object.values(o)) walk(cell, v);
    }
};
for (const [cell, o] of Object.entries(out.cells)) {
    if (cell === "paintdir") for (const [pair, v] of Object.entries(o)) walk(`paintdir ${pair}`, v);
    else for (const [b, v] of Object.entries(o)) walk(`${cell} ${b}`, v);
}
out.tally = tally;
const file = join(LANE, `readings/hint/versus-${opt.label}-${opt.engine}.json`);
writeFileSync(file, JSON.stringify(out, null, 1));
console.log("wrote", file);
console.log(JSON.stringify(tally, null, 1));
