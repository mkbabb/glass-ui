// probe.mjs --engine chromium|webkit [--builds base,cure,gate,plant] [--cells turn,reshow]
//           [--turnBuilds a,b] [--reshowBuilds a,b] [--label name]
// The hint-strip critic's round-3 probe (critique-r3/tools/probe.mjs), copied for the landing:
// it serves each trees/hint-dist-<build> from this process, opens
// one headless browser and a new context per page; each context, the browser and the
// servers close in `finally`. Page: critique-r3/tools/pages/crit3.vue (the solid strip in
// a 320 px box, overflowing at rest).
//   turn    the strip at rest, turned while it stands still: by its section's `dir`
//           (ltr to rtl and rtl to ltr) and by a CSS `direction` (none to rtl, rtl to
//           ltr), light and dark, motion on and reduced. Read after each of the 8 frames
//           from the turn (after the frame's paint): whether the port's direction
//           attribute disagrees with the strip's direction while the window is drawn
//           (`mismatch`, the strip then draws from the wrong end), and 400 ms after, the
//           lit columns along the middle row. Green when the strip lights 290 columns or
//           more at the end and its direction is the one turned to.
//   reshow  the strip at rest, hidden for 300 ms and shown again, by `display: none`
//           (v-show) or by taking it out of the document and putting it back (as a
//           cached <KeepAlive> view is); the port read after each of the 15 frames from
//           the show. In a 320 px box the strip overflows: at rest only the end hides
//           tabs, so green when the start's ramp reads 0.5 px or less on every frame. In
//           a 1400 px box it fits: green when no frame draws a mask and both ramps read
//           0.5 px or less. ltr and rtl, light, motion on and reduced.
//   flip    the build seat's own sweep, on its flip page (tools/harness/pages/flip.vue):
//           the width where the solid strip fits found by search, the box moved one px a
//           frame from 30 px wider to 30 px narrower and back, then 30 frames more. Green
//           when the mask arrives with both ramps at 0.5 px or less, the end's ramp then
//           opens to 12 px or more, the mask leaves only with both ramps at 0.5 px or less,
//           and 500 ms after, the fitting strip has no mask and no feather attribute.
//           ltr, rtl and css, motion on and reduced.
// Writes critique-r3/readings/probe-<label>-<engine>.json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const LANE = resolve(HERE, "../..");
const READINGS = join(LANE, "readings/hint");
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const opt = { engine: "chromium", builds: "base,cure,gate,plant", cells: "turn,reshow", label: "" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = new Set(opt.cells.split(","));
const TURN = (opt.turnBuilds ?? opt.builds).split(",");
const RESHOW = (opt.reshowBuilds ?? opt.builds).split(",");
const FLIP = (opt.flipBuilds ?? opt.builds).split(",");
const BUILDS = [...new Set([...(CELLS.has("turn") ? TURN : []), ...(CELLS.has("reshow") ? RESHOW : []), ...(CELLS.has("flip") ? FLIP : [])])];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine: opt.engine, at: new Date().toString(), cells: {} };

const servers = {};
let browser;
try {
    for (const b of BUILDS) servers[b] = await serve(join(LANE, `trees/hint-dist-${b}`));
    const url = (b, q) => `http://127.0.0.1:${servers[b].address().port}/?${q}`;
    browser = await pw[opt.engine].launch({ headless: true });
    out.version = browser.version();

    async function withPage(b, which, o, fn, w = 320) {
        const ctx = await browser.newContext({
            viewport: { width: 900, height: 400 },
            deviceScaleFactor: 1,
            colorScheme: o.scheme,
            reducedMotion: o.motion,
        });
        try {
            const page = await ctx.newPage();
            await page.goto(url(b, `c=crit3&which=${which}&scheme=${o.scheme}&w=${w}`));
            await page.waitForFunction(() => window.__hintReady === true && !!window.__c3, null, { timeout: 30000 });
            await sleep(300);
            return await fn(page);
        } finally {
            await ctx.close();
        }
    }
    async function lit(page) {
        const g = await page.evaluate(() => window.__c3.read());
        const png = PNG.sync.read(await page.screenshot());
        const y = Math.round(g.rect.y + g.rect.h / 2);
        let n = 0;
        for (let x = Math.round(g.rect.x); x < Math.round(g.rect.x + g.rect.w); x++) {
            const i = (png.width * y + x) * 4;
            if ((png.data[i] - png.data[i + 1]) / 170 >= 0.5) n++;
        }
        return { lit: n, width: Math.round(g.rect.w), direction: g.direction, rtlAttr: g.rtlAttr, overflow: g.overflow, feather: g.feather, scrollLeft: g.scrollLeft };
    }

    if (CELLS.has("turn")) {
        const res = {};
        const cases = [
            ["attr", "ltr", "rtl"],
            ["attr", "rtl", "ltr"],
            ["css", "none", "rtl"],
            ["css", "css", "ltr"],
        ];
        for (const b of TURN) {
            res[b] = {};
            for (const [how, which, to] of cases)
                for (const scheme of ["light", "dark"])
                    for (const motion of ["no-preference", "reduce"]) {
                        res[b][`${how}:${which}->${to}/${scheme}/${motion}`] = await withPage(b, which, { scheme, motion }, async (page) => {
                            const before = await lit(page);
                            const frames = await page.evaluate(([h, t]) => window.__c3.turn(h, t, 8), [how, to]);
                            await sleep(400);
                            const after = await lit(page);
                            const wrong = frames.map((f) => f.mismatch);
                            return {
                                verdict: after.direction === to && after.lit >= 290 ? "green" : "red",
                                before,
                                after,
                                mismatchFrames: wrong.filter(Boolean).length,
                                perFrame: frames.map((f) => `${f.direction[0]}${f.rtlAttr ? "R" : "-"}${f.mismatch ? "!" : ""} runs=${f.runs}`),
                            };
                        });
                    }
        }
        out.cells.turn = res;
    }

    if (CELLS.has("reshow")) {
        const res = {};
        for (const b of RESHOW) {
            res[b] = {};
            for (const w of [320, 1400])
                for (const how of ["reshow", "reattach"])
                    for (const which of ["ltr", "rtl"])
                        for (const motion of ["no-preference", "reduce"]) {
                            res[b][`${w}/${how}/${which}/${motion}`] = await withPage(b, which, { scheme: "light", motion }, async (page) => {
                                const rest = await page.evaluate(() => window.__c3.read());
                                const frames = await page.evaluate((h) => window.__c3[h](300, 15), how);
                                const peakStart = Math.max(...frames.map((f) => f.fadeStart));
                                const peakEnd = Math.max(...frames.map((f) => f.fadeEnd));
                                const maskFrames = frames.filter((f) => f.mask).length;
                                const green = w === 320 ? peakStart <= 0.5 : maskFrames === 0 && peakStart <= 0.5 && peakEnd <= 0.5;
                                return {
                                    verdict: green ? "green" : "red",
                                    rest: { overflow: rest.overflow, feather: rest.feather, mask: rest.mask, fadeStart: rest.fadeStart, fadeEnd: rest.fadeEnd },
                                    peakStart: Math.round(peakStart * 100) / 100,
                                    peakEnd: Math.round(peakEnd * 100) / 100,
                                    maskFrames,
                                    framesWithStartRamp: frames.filter((f) => f.fadeStart > 0.5).length,
                                    perFrame: frames.map((f) => `${f.overflow ? "O" : "-"}${f.feather ? "F" : "-"}${f.mask ? "M" : "-"} s=${f.fadeStart.toFixed(1)} e=${f.fadeEnd.toFixed(1)}`),
                                };
                            }, w);
                        }
        }
        out.cells.reshow = res;
    }

    if (CELLS.has("flip")) {
        const res = {};
        const ramp = (r) => Math.max(r.fadeStart, r.fadeEnd);
        for (const b of FLIP) {
            res[b] = {};
            for (const which of ["ltr", "rtl", "css"])
                for (const motion of ["no-preference", "reduce"]) {
                    const ctx = await browser.newContext({ viewport: { width: 1500, height: 500 }, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: motion });
                    try {
                        const page = await ctx.newPage();
                        await page.goto(url(b, `c=flip&which=${which}&scheme=light`));
                        await page.waitForFunction(() => window.__hintReady === true && !!window.__flip, null, { timeout: 30000 });
                        const read = () => page.evaluate(() => window.__flip.read());
                        const over = async (w) => {
                            await page.evaluate((x) => window.__flip.width(x), w);
                            await page.evaluate(() => window.__flip.frames(3));
                            return (await read()).overflow;
                        };
                        let lo = 300, hi = 1400;
                        while (hi - lo > 1) {
                            const mid = Math.round((lo + hi) / 2);
                            if (await over(mid)) lo = mid;
                            else hi = mid;
                        }
                        const at = hi;
                        await page.evaluate((x) => window.__flip.width(x), at + 30);
                        await sleep(400);
                        const into = await page.evaluate(([a, z]) => window.__flip.sweep(a, z), [at + 30, at - 30]);
                        await sleep(400);
                        const outOf = await page.evaluate(([a, z]) => window.__flip.sweep(a, z), [at - 30, at + 30]);
                        const tail = await page.evaluate(() => window.__flip.frames(30));
                        await sleep(500);
                        const rest = await read();
                        const outLog = [...outOf, ...tail];
                        const arrive = into.findIndex((r, i) => r.mask && (i === 0 || !into[i - 1].mask));
                        const arriveRamp = arrive >= 0 ? ramp(into[arrive]) : -1;
                        const opened = arrive >= 0 ? Math.max(...into.slice(arrive).map(ramp)) : 0;
                        const leaves = [];
                        for (let i = 1; i < outLog.length; i++) if (outLog[i - 1].mask && !outLog[i].mask) leaves.push({ i, lastRamp: Math.round(ramp(outLog[i - 1]) * 1000) / 1000 });
                        const fits = outLog.findIndex((r) => !r.overflow);
                        const ok = arrive >= 0 && arriveRamp <= 0.5 && opened >= 12 && leaves.length > 0 && leaves.every((l) => l.lastRamp <= 0.5) && !rest.mask && !rest.feather;
                        res[b][`${which}/${motion}`] = {
                            verdict: ok ? "green" : "red",
                            fitsFrom: at,
                            arriveRamp: Math.round(arriveRamp * 1000) / 1000,
                            opened: Math.round(opened * 10) / 10,
                            leaves,
                            framesHeldAfterFit: leaves.length ? leaves[0].i - fits : null,
                            rest: { mask: rest.mask, feather: rest.feather },
                        };
                    } finally {
                        await ctx.close();
                    }
                }
        }
        out.cells.flip = res;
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
            tally[k] ??= {};
            tally[k][r.verdict] = (tally[k][r.verdict] ?? 0) + 1;
        }
out.tally = tally;
const file = join(READINGS, `probe${opt.label ? `-${opt.label}` : ""}-${opt.engine}.json`);
writeFileSync(file, JSON.stringify(out, null, 1));
console.log("wrote", file);
console.log(JSON.stringify(tally));
