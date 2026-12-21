// The hints and strips lane's probe, copied for the 11.4.0 landing, part 2: LANE is this
// folder, its builds are trees/hint-dist-<build> and its readings readings/hint/.
// r3.mjs --engine chromium|webkit --label <name> [--cells lit,flip,fast,turn] [--builds base,cure-r2,cure]
// Round 3's witness: the strip's feather under a CSS `direction`, and at the overflow
// flip. It serves each trees/dist-<build> from this process (tools/serve.mjs), opens one
// headless browser and a context per page, each closed in `finally`; the browser and the
// servers close in `finally`. Pages: tools/harness/pages/flip.vue. Each cell carries its
// own verdict. Writes readings/r3-<label>-<engine>.json.
//   lit    the solid strip at rest in a 320 px box, by `dir="ltr"`, `dir="rtl"` and a CSS
//          `direction: rtl` with no `dir` (css), light and dark: how many of the strip's
//          columns show the tabs' red at half strength or more along its middle row.
//          Green at 290 or more (at rest one end is cut, and its ramp is 16 px).
//   flip   the box narrowed until the strip overflows (a search), then moved one px a
//          frame from 30 px wider than the flip to 30 px narrower, and back; ltr, rtl
//          and css, motion on and reduced. Each frame reads the port's mask, its feather
//          attribute and both ramps. Green when the mask arrives with both ramps at 0.5
//          px or less and the far end's ramp then opens to 12 px or more; when the mask
//          leaves only after both ramps are at 0.5 px or less; when no frame moves a ramp
//          by more than 8 px; and when, 500 ms after, the fitting strip has no mask and
//          no feather attribute.
//   fast   the strip overflowing at 120 px under the flip, panned to its end, then its
//          box widened to 60 px past the flip in one frame, ltr and rtl, motion on and
//          reduced; 40 frames read. Green when the mask holds until both ramps are at 0.5
//          px or less, the open ramp narrows over 3 frames or more, and it ends with no
//          mask.
//   turn   the strip overflowing in a 320 px box, ltr, at rest or panned to its middle;
//          then turned rtl while it stands still, by its section's `dir` (attr) or a CSS
//          `direction` (css). Read 400 ms after: the strip's direction, the port's
//          direction attribute and the lit columns. Green when the strip reads rtl and
//          290 columns or more are lit (a turn puts both engines' strips back at their
//          inline start, so a turn from the middle ends at rest).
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

const opt = { engine: "chromium", label: "r3", cells: "lit,flip,fast,turn", builds: "base,cure-r2,cure" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = new Set(opt.cells.split(","));
const BUILDS = opt.builds.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { label: opt.label, engine: opt.engine, at: new Date().toString(), cells: {} };
const EPS = 0.5;

const servers = {};
let browser;
try {
    for (const b of BUILDS) servers[b] = await serve(join(LANE, `trees/hint-dist-${b}`));
    const url = (b, q) => `http://127.0.0.1:${servers[b].address().port}/?${q}`;
    browser = await pw[opt.engine].launch({ headless: true });
    out.version = browser.version();

    async function withPage(b, which, ctxOpt, fn) {
        const ctx = await browser.newContext({
            viewport: { width: 1500, height: 500 },
            deviceScaleFactor: 1,
            colorScheme: ctxOpt.scheme ?? "light",
            reducedMotion: ctxOpt.motion ?? "no-preference",
        });
        try {
            const page = await ctx.newPage();
            await page.goto(url(b, `c=flip&which=${which}&scheme=${ctxOpt.scheme ?? "light"}`));
            await page.waitForFunction(() => window.__hintReady === true && !!window.__flip, null, { timeout: 30000 });
            return await fn(page);
        } finally {
            await ctx.close();
        }
    }
    const read = (page) => page.evaluate(() => window.__flip.read());
    // Columns along the strip's middle row where the red reaches half its strength.
    async function lit(page) {
        const g = await read(page);
        const png = PNG.sync.read(await page.screenshot());
        const y = Math.round(g.rect.y + g.rect.h / 2);
        let n = 0;
        let first = -1;
        let last = -1;
        for (let x = Math.round(g.rect.x), c = 0; x < Math.round(g.rect.x + g.rect.w); x++, c++) {
            const i = (png.width * y + x) * 4;
            const cover = Math.max(0, Math.min(1, (png.data[i] - png.data[i + 1]) / 170));
            if (cover >= 0.5) {
                n++;
                if (first < 0) first = c;
                last = c;
            }
        }
        return { lit: n, width: Math.round(g.rect.w), fromLeft: first, fromRight: first < 0 ? -1 : Math.round(g.rect.w) - 1 - last, g };
    }
    async function flipWidth(page) {
        const over = async (w) => {
            await page.evaluate((x) => window.__flip.width(x), w);
            await page.evaluate(() => window.__flip.frames(3));
            return (await read(page)).overflow;
        };
        let lo = 300;
        let hi = 1400;
        while (hi - lo > 1) {
            const mid = Math.round((lo + hi) / 2);
            if (await over(mid)) lo = mid;
            else hi = mid;
        }
        return hi; // the narrowest width that fits
    }
    const ramp = (r) => Math.max(r.fadeStart, r.fadeEnd);
    const fmt = (r) => `${r.px} ${r.overflow ? "O" : "-"}${r.mask ? "M" : "-"}${r.feather ? "F" : "-"} s=${r.fadeStart.toFixed(1)} e=${r.fadeEnd.toFixed(1)}`;
    // Every frame where the mask leaves, with the last masked frame's ramps.
    const leaves = (log) => {
        const res = [];
        for (let i = 1; i < log.length; i++) if (log[i - 1].mask && !log[i].mask) res.push({ at: log[i].px, lastRamp: ramp(log[i - 1]) });
        return res;
    };
    const arrives = (log) => {
        const res = [];
        for (let i = 0; i < log.length; i++) if (log[i].mask && (i === 0 || !log[i - 1].mask)) res.push({ at: log[i].px, ramp: ramp(log[i]), i });
        return res;
    };
    const maxStep = (log) => {
        let m = 0;
        for (let i = 1; i < log.length; i++) {
            if (!log[i].mask || !log[i - 1].mask) continue;
            m = Math.max(m, Math.abs(log[i].fadeStart - log[i - 1].fadeStart), Math.abs(log[i].fadeEnd - log[i - 1].fadeEnd));
        }
        return m;
    };

    // ── lit ──────────────────────────────────────────────────────────────────────
    if (CELLS.has("lit")) {
        const res = {};
        for (const b of BUILDS) {
            res[b] = {};
            for (const which of ["ltr", "rtl", "css"]) {
                for (const scheme of ["light", "dark"]) {
                    res[b][`${which}/${scheme}`] = await withPage(b, which, { scheme }, async (page) => {
                        await page.evaluate(() => window.__flip.width(320));
                        await sleep(500);
                        const L = await lit(page);
                        return {
                            verdict: L.lit >= 290 ? "green" : "red",
                            lit: L.lit,
                            width: L.width,
                            fromLeft: L.fromLeft,
                            fromRight: L.fromRight,
                            direction: L.g.direction,
                            portRtl: L.g.rtlAttr,
                            overflow: L.g.overflow,
                            scrollLeft: L.g.scrollLeft,
                        };
                    });
                }
            }
        }
        out.cells.lit = res;
    }

    // ── flip ─────────────────────────────────────────────────────────────────────
    if (CELLS.has("flip")) {
        const res = {};
        for (const b of BUILDS) {
            res[b] = {};
            for (const which of ["ltr", "rtl", "css"]) {
                for (const motion of ["no-preference", "reduce"]) {
                    res[b][`${which}/${motion}`] = await withPage(b, which, { motion }, async (page) => {
                        const at = await flipWidth(page);
                        await page.evaluate((x) => window.__flip.width(x), at + 30);
                        await sleep(400);
                        const into = await page.evaluate(([a, z]) => window.__flip.sweep(a, z), [at + 30, at - 30]);
                        await sleep(400);
                        const outOf = await page.evaluate(([a, z]) => window.__flip.sweep(a, z), [at - 30, at + 30]);
                        const tail = await page.evaluate(() => window.__flip.frames(30));
                        await sleep(500);
                        const rest = await read(page);
                        const intoLog = into;
                        const outLog = [...outOf, ...tail];
                        const arr = arrives(intoLog);
                        const opened = arr.length ? Math.max(...intoLog.slice(arr[0].i, arr[0].i + 30).map(ramp)) : 0;
                        const lv = leaves(outLog);
                        const step = Math.max(maxStep(intoLog), maxStep(outLog));
                        const ok =
                            arr.length > 0 &&
                            arr.every((a) => a.ramp <= EPS) &&
                            opened >= 12 &&
                            lv.length > 0 &&
                            lv.every((l) => l.lastRamp <= EPS) &&
                            step <= 8 &&
                            !rest.mask &&
                            !rest.feather;
                        const fo = outLog.findIndex((r) => !r.overflow);
                        return {
                            verdict: ok ? "green" : "red",
                            fitsFrom: at,
                            arrives: arr,
                            opened,
                            leaves: lv,
                            maxStep: Math.round(step * 10) / 10,
                            rest: { mask: rest.mask, feather: rest.feather, overflow: rest.overflow },
                            outFrames: outLog.slice(Math.max(0, fo - 3), fo + 12).map(fmt),
                            intoFrames: arr.length ? intoLog.slice(Math.max(0, arr[0].i - 1), arr[0].i + 10).map(fmt) : [],
                        };
                    });
                }
            }
        }
        out.cells.flip = res;
    }

    // ── fast ─────────────────────────────────────────────────────────────────────
    if (CELLS.has("fast")) {
        const res = {};
        for (const b of BUILDS) {
            res[b] = {};
            for (const which of ["ltr", "rtl"]) {
                for (const motion of ["no-preference", "reduce"]) {
                    res[b][`${which}/${motion}`] = await withPage(b, which, { motion }, async (page) => {
                        const at = await flipWidth(page);
                        await page.evaluate((x) => window.__flip.width(x), at - 120);
                        await sleep(400);
                        await page.evaluate(() => {
                            const t = document.querySelector(".fl-box .segmented-tabs");
                            t.style.scrollBehavior = "auto";
                            const max = t.scrollWidth - t.clientWidth;
                            t.scrollLeft = getComputedStyle(t).direction === "rtl" ? -max : max;
                        });
                        await sleep(400);
                        const before = await read(page);
                        await page.evaluate((x) => window.__flip.width(x), at + 60);
                        const log = await page.evaluate(() => window.__flip.frames(40));
                        const all = [before, ...log];
                        const lv = leaves(all);
                        const narrowing = log.filter((r) => r.mask && ramp(r) > EPS && ramp(r) < before.fadeStart + before.fadeEnd - EPS).length;
                        const end = log.at(-1);
                        const ok = before.mask && ramp(before) >= 12 && lv.length > 0 && lv.every((l) => l.lastRamp <= EPS) && narrowing >= 3 && !end.mask && !end.feather;
                        return {
                            verdict: ok ? "green" : "red",
                            fitsFrom: at,
                            before: fmt(before),
                            leaves: lv,
                            narrowingFrames: narrowing,
                            end: { mask: end.mask, feather: end.feather, overflow: end.overflow },
                            frames: log.slice(0, 14).map(fmt),
                        };
                    });
                }
            }
        }
        out.cells.fast = res;
    }

    // ── turn ─────────────────────────────────────────────────────────────────────
    if (CELLS.has("turn")) {
        const res = {};
        for (const b of BUILDS) {
            res[b] = {};
            for (const how of ["attr", "css"]) for (const at of ["rest", "mid"]) {
                res[b][`${how}/${at}`] = await withPage(b, "turn", {}, async (page) => {
                    await sleep(400);
                    if (at === "mid")
                        await page.evaluate(() => {
                            const t = document.querySelector(".fl-box .segmented-tabs");
                            t.style.scrollBehavior = "auto";
                            t.scrollLeft = Math.round((t.scrollWidth - t.clientWidth) / 2);
                        });
                    await sleep(400);
                    const L0 = await lit(page);
                    await page.evaluate((h) => window.__flip.turn(h), how);
                    await sleep(400);
                    const L1 = await lit(page);
                    return {
                        verdict: L1.g.direction === "rtl" && L1.lit >= 290 ? "green" : "red",
                        before: { lit: L0.lit, direction: L0.g.direction, portRtl: L0.g.rtlAttr, overflow: L0.g.overflow, scrollLeft: L0.g.scrollLeft },
                        after: { lit: L1.lit, direction: L1.g.direction, portRtl: L1.g.rtlAttr, overflow: L1.g.overflow, scrollLeft: L1.g.scrollLeft, fromLeft: L1.fromLeft, fromRight: L1.fromRight },
                    };
                });
            }
        }
        out.cells.turn = res;
    }
} finally {
    if (browser) await browser.close();
    for (const s of Object.values(servers)) s.close();
}

const tally = {};
for (const [cell, o] of Object.entries(out.cells))
    for (const [b, v] of Object.entries(o))
        for (const r of Object.values(v)) {
            const k = `${cell} ${b}`;
            tally[k] ??= { green: 0, red: 0 };
            tally[k][r.verdict]++;
        }
out.tally = tally;
const file = join(LANE, `readings/hint/r3-${opt.label}-${opt.engine}.json`);
writeFileSync(file, JSON.stringify(out, null, 1));
console.log("wrote", file);
console.log(JSON.stringify(tally, null, 1));
