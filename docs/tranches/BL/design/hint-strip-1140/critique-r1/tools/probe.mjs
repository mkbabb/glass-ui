// probe.mjs --engine chromium|webkit [--cells paintdiff,railrtl,shadow,hintfade]
// The critic's round-1 probe. It serves trees/crit-dist-{stack,cure,gate} from this
// process (the lane's serve.mjs), launches one headless browser, opens a context per cell
// and build, and closes each context, the browser and the servers in `finally`. Writes
// critique-r1/readings/probe-<engine>.json.
//   paintdiff  the solid strip (ltr and rtl) and a labelled strip with its first or last
//              tab chosen, at the start, midway and at the end of its pan: the cure's
//              pixels against the stack's (no port, no mask, tabs in the same place), by
//              column; a column that differs outside the feather ramps is a finding
//   railrtl    useStripOverflow's pan(3) and pan(-3) on a rail, ltr and rtl
//   shadow     a hint teleported into a shadow root over the triggers of that root:
//              data-hoverable, and the pointer moved onto the hint over a covered trigger
//   hintfade   the plain hint's opacity per frame in and out: motion allowed, reduced, and
//              at --motion-tempo: 2
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const LANE = resolve(HERE, "../..");
const { serve } = await import(join(LANE, "tools/serve.mjs"));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const opt = { engine: "chromium", cells: "paintdiff,railrtl,shadow,hintfade" };
const av = process.argv.slice(2);
for (let i = 0; i < av.length; i += 2) opt[av[i].replace(/^--/, "")] = av[i + 1];
const CELLS = new Set(opt.cells.split(","));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { engine: opt.engine, at: new Date().toString(), cells: {} };

const servers = {};
let browser;
try {
    for (const b of ["stack", "cure", "gate"]) servers[b] = await serve(join(LANE, `trees/crit-dist-${b}`));
    const url = (b, q) => `http://127.0.0.1:${servers[b].address().port}/?${q}`;
    browser = await pw[opt.engine].launch({ headless: true });

    async function withPage(b, q, ctxOpt, fn) {
        const ctx = await browser.newContext({ viewport: { width: 900, height: 640 }, deviceScaleFactor: 1, ...ctxOpt });
        try {
            const page = await ctx.newPage();
            await page.goto(url(b, q));
            await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
            return await fn(page);
        } finally {
            await ctx.close();
        }
    }

    if (CELLS.has("paintdiff")) {
        const res = {};
        for (const which of ["paint-ltr", "paint-rtl", "ends-first", "ends-last"]) {
            const shots = {};
            for (const b of ["stack", "cure"]) {
                shots[b] = await withPage(b, `c=crit&which=${which}`, { colorScheme: "light" }, async (page) => {
                    const states = {};
                    for (const state of ["start", "mid", "end"]) {
                        await page.evaluate((state) => {
                            const t = document.querySelector(".segmented-tabs");
                            t.style.scrollBehavior = "auto";
                            const max = t.scrollWidth - t.clientWidth;
                            const rtl = getComputedStyle(t).direction === "rtl";
                            const target = state === "start" ? 0 : state === "end" ? max : Math.round(max / 2);
                            t.scrollLeft = rtl ? -target : target;
                        }, state);
                        await sleep(500);
                        const meta = await page.evaluate(() => {
                            const t = document.querySelector(".segmented-tabs");
                            const port = t.querySelector(".segmented-tabs__port");
                            const r = t.getBoundingClientRect();
                            const cs = port ? getComputedStyle(port) : null;
                            return {
                                rect: { x: r.x, y: r.y, w: r.width, h: r.height },
                                dir: getComputedStyle(t).direction,
                                overflow: t.hasAttribute("data-overflow"),
                                scrollLeft: t.scrollLeft,
                                clientWidth: t.clientWidth,
                                scrollWidth: t.scrollWidth,
                                padLeft: getComputedStyle(t).paddingLeft,
                                port: port
                                    ? {
                                          fadeStart: port.hasAttribute("data-fade-start"),
                                          fadeEnd: port.hasAttribute("data-fade-end"),
                                          offsetWidth: port.offsetWidth,
                                          maskPosition: cs.maskPosition || cs.webkitMaskPosition,
                                          maskSize: cs.maskSize || cs.webkitMaskSize,
                                          fadeStartPx: cs.getPropertyValue("--fade-start"),
                                          fadeEndPx: cs.getPropertyValue("--fade-end"),
                                      }
                                    : null,
                                tabs: [...t.querySelectorAll(".segmented-tab")].map((b) => {
                                    const q = b.getBoundingClientRect();
                                    return Math.round((q.x - r.x) * 10) / 10;
                                }),
                            };
                        });
                        const m = 6;
                        const png = await page.screenshot({
                            clip: { x: Math.floor(meta.rect.x) - m, y: Math.floor(meta.rect.y) - m, width: Math.ceil(meta.rect.w) + 2 * m, height: Math.ceil(meta.rect.h) + 2 * m },
                        });
                        states[state] = { meta, png: PNG.sync.read(png) };
                    }
                    return states;
                });
            }
            res[which] = {};
            for (const state of ["start", "mid", "end"]) {
                const a = shots.stack[state].png;
                const c = shots.cure[state].png;
                const w = Math.min(a.width, c.width);
                const hgt = Math.min(a.height, c.height);
                const cols = [];
                for (let x = 0; x < w; x++) {
                    let mx = 0;
                    for (let y = 0; y < hgt; y++) {
                        for (let k = 0; k < 3; k++) {
                            const d = Math.abs(a.data[(y * a.width + x) * 4 + k] - c.data[(y * c.width + x) * 4 + k]);
                            if (d > mx) mx = d;
                        }
                    }
                    cols.push(mx);
                }
                // Runs of columns whose largest channel difference passes 16, in px from the
                // track's left border edge.
                const runs = [];
                let s0 = -1;
                for (let x = 0; x <= w; x++) {
                    const on = x < w && cols[x] > 16;
                    if (on && s0 < 0) s0 = x;
                    if (!on && s0 >= 0) {
                        runs.push({ from: s0 - 6, to: x - 1 - 6, max: Math.max(...cols.slice(s0, x)) });
                        s0 = -1;
                    }
                }
                res[which][state] = {
                    stack: shots.stack[state].meta,
                    cure: shots.cure[state].meta,
                    tabsMoved: JSON.stringify(shots.stack[state].meta.tabs) !== JSON.stringify(shots.cure[state].meta.tabs),
                    diffRuns: runs,
                    differingColumns: cols.filter((v) => v > 16).length,
                    width: w,
                };
            }
        }
        out.cells.paintdiff = res;
    }

    if (CELLS.has("railrtl")) {
        const res = {};
        for (const dir of ["ltr", "rtl"]) {
            res[dir] = await withPage("cure", `c=critrail&which=${dir}`, { colorScheme: "light" }, async (page) => {
                await sleep(300);
                const steps = [{ step: "rest", ...(await page.evaluate(() => window.__crail.read())) }];
                await page.evaluate(() => window.__crail.pan(3));
                await sleep(700);
                steps.push({ step: "pan(3)", ...(await page.evaluate(() => window.__crail.read())) });
                await page.evaluate(() => window.__crail.pan(3));
                await sleep(700);
                steps.push({ step: "pan(3) again", ...(await page.evaluate(() => window.__crail.read())) });
                await page.evaluate(() => window.__crail.pan(-3));
                await sleep(700);
                steps.push({ step: "pan(-3)", ...(await page.evaluate(() => window.__crail.read())) });
                return steps;
            });
        }
        out.cells.railrtl = res;
    }

    if (CELLS.has("shadow")) {
        const res = {};
        for (const b of ["stack", "cure"]) {
            res[b] = await withPage(b, "c=crit&which=shadow", { colorScheme: "light" }, async (page) => {
                const box = async (sel) => page.locator(sel).first().boundingBox();
                await page.mouse.move(5, 5);
                const l2 = await box("[data-k=l2]");
                const u2 = await box("[data-k=u2]");
                await page.mouse.move(l2.x + l2.width / 2, l2.y + l2.height / 2, { steps: 6 });
                await sleep(1100);
                const hint = page.locator("[data-hint=l2]");
                const opened = await hint.count();
                const read = async () =>
                    page.evaluate(() => {
                        const shadow = document.querySelector("[data-testid=host]").shadowRoot;
                        const q = (k) => shadow.querySelector(`[data-hint=${k}]`);
                        const l2h = q("l2");
                        return {
                            l2: l2h ? { state: l2h.getAttribute("data-state"), hoverable: l2h.hasAttribute("data-hoverable"), inShadow: l2h.getRootNode() instanceof ShadowRoot, pe: getComputedStyle(l2h).pointerEvents } : null,
                            u2: q("u2") ? q("u2").getAttribute("data-state") : null,
                            triggersInDocument: document.querySelectorAll("[data-grace-area-trigger]").length,
                            triggersInShadow: shadow.querySelectorAll("[data-grace-area-trigger]").length,
                        };
                    });
                const atOpen = await read();
                const plate = opened ? await hint.boundingBox() : null;
                let onCover = null;
                if (plate) {
                    // A point over both the hint and the upper trigger it covers.
                    const x = Math.max(plate.x + 2, Math.min(u2.x + u2.width / 2, plate.x + plate.width - 2));
                    const y = Math.max(u2.y + 2, Math.min(u2.y + u2.height - 3, plate.y + plate.height - 3));
                    const inside = y >= plate.y && y <= plate.y + plate.height && y >= u2.y && y <= u2.y + u2.height;
                    await page.mouse.move(x, y, { steps: 10 });
                    await sleep(900);
                    onCover = { point: { x, y }, overBoth: inside, ...(await read()) };
                }
                return { l2, u2, plate, atOpen, onCover };
            });
        }
        out.cells.shadow = res;
    }

    if (CELLS.has("hintfade")) {
        const res = {};
        for (const mode of ["motion", "reduce", "tempo2"]) {
            res[mode] = {};
            for (const b of ["stack", "cure"]) {
                res[mode][b] = await withPage(
                    b,
                    "c=hints&which=plain",
                    { colorScheme: "light", reducedMotion: mode === "reduce" ? "reduce" : "no-preference" },
                    async (page) => {
                        if (mode === "tempo2") await page.evaluate(() => document.documentElement.style.setProperty("--motion-tempo", "2"));
                        await page.mouse.move(5, 5);
                        await page.evaluate(() => {
                            window.__s = [];
                            const t0 = performance.now();
                            const loop = (t) => {
                                const el = document.querySelector("[data-testid=hint-a]");
                                window.__s.push([Math.round(t - t0), el ? +getComputedStyle(el).opacity : -1]);
                                if (t - t0 < 3200) requestAnimationFrame(loop);
                            };
                            requestAnimationFrame(loop);
                        });
                        const a = await page.locator("[data-testid=a]").boundingBox();
                        await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2, { steps: 4 });
                        await sleep(1400);
                        await page.mouse.move(a.x + a.width / 2, a.y + 260, { steps: 4 });
                        await sleep(1200);
                        const s = await page.evaluate(() => window.__s);
                        // In: first frame above 0 to first at 0.99 or more. Out: first frame
                        // under 0.99 after the peak to the first frame the plate is gone or at 0.
                        const iUp = s.findIndex(([, o]) => o > 0);
                        const iFull = s.findIndex(([, o], i) => i >= iUp && o >= 0.99);
                        const iDrop = s.findIndex(([, o], i) => i > iFull && o < 0.99);
                        const iGone = s.findIndex(([, o], i) => i > iDrop && o <= 0);
                        return {
                            inMs: iUp >= 0 && iFull >= 0 ? s[iFull][0] - s[Math.max(0, iUp - 1)][0] : null,
                            inFrames: iUp >= 0 && iFull >= 0 ? iFull - iUp + 1 : null,
                            outMs: iDrop >= 0 && iGone >= 0 ? s[iGone][0] - s[Math.max(0, iDrop - 1)][0] : null,
                            outFrames: iDrop >= 0 && iGone >= 0 ? iGone - iDrop + 1 : null,
                            inTrace: iUp >= 0 ? s.slice(Math.max(0, iUp - 1), iFull + 1).map(([t, o]) => `${t}:${o.toFixed(2)}`) : [],
                            outTrace: iDrop >= 0 ? s.slice(Math.max(0, iDrop - 1), iGone + 1).map(([t, o]) => `${t}:${o.toFixed(2)}`) : [],
                        };
                    },
                );
            }
        }
        out.cells.hintfade = res;
    }
} finally {
    if (browser) await browser.close();
    for (const s of Object.values(servers)) s.close();
}
const file = join(LANE, `critique-r1/readings/probe-${opt.engine}.json`);
writeFileSync(file, JSON.stringify(out, null, 1));
console.log("wrote", file);
