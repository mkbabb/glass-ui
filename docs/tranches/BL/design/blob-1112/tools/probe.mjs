// probe.mjs: the Blob lane's witness cells, each run on every build named.
//
//   node probe.mjs <port> <chromium-gpu|chromium|webkit> <out.json> <labels> <cells>
//
// <labels> is a comma list of builds under trees/dist (served at /<label>/); <cells> a
// comma list of the cells below. One browser per run, a new context per cell and build,
// each context and the browser closed in finally. 1440 x 900 at DPR 2, light.
//
// chromium-gpu launches full Chrome for Testing (channel "chromium") with ANGLE on Metal:
// the frame timings and paint counts here need the GPU lane, because the default headless
// shell paints on SwiftShader. "chromium" is that default shell, used only for the
// parked cell, since color's software tier (where the hero is parked) is SwiftShader.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, labelArg, cellArg] = process.argv.slice(2);
if (!port || !engine || !out || !labelArg || !cellArg) {
    console.error("usage: node probe.mjs <port> <engine> <out.json> <labels> <cells>");
    process.exit(2);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch() {
    if (engine === "webkit") return webkit.launch();
    if (engine === "chromium-gpu")
        return chromium.launch({
            channel: "chromium",
            args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-webgpu"],
        });
    return chromium.launch();
}

async function open(ctx, label, query) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.mouse.move(5, 5);
    await page.goto(`http://127.0.0.1:${port}/${label}/?bl=1&${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__blReady === true, null, { timeout: 20000 });
    await page.waitForFunction(() => window.__bl.paints > 0, null, { timeout: 20000 });
    return { page, errors };
}

const status = (page) => page.evaluate(() => window.__bl.status.at(-1));

// Park the hero as color's HeroBlob does on its software tier: running from mount, then
// paused once its first frames have landed (here after 2 s), and given 600 ms to come
// to rest.
async function park(page) {
    await sleep(2000);
    await page.evaluate(() => window.__bl.setPaused(true));
    await sleep(600);
}

// A screenshot of the canvas, read in the page: the pixels that differ from the page's
// background, and (given an earlier shot) the pixels that differ between the two.
async function shot(page) {
    const buf = await page.locator("[data-testid=goo-blob-canvas]").screenshot();
    return buf.toString("base64");
}
function shotStats(page, a, b) {
    return page.evaluate(
        async ([a, b]) => {
            const load = async (b64) => {
                const img = new Image();
                img.src = `data:image/png;base64,${b64}`;
                await img.decode();
                const c = document.createElement("canvas");
                c.width = img.width;
                c.height = img.height;
                const x = c.getContext("2d", { willReadFrequently: true });
                x.drawImage(img, 0, 0);
                return x.getImageData(0, 0, c.width, c.height);
            };
            const A = await load(a);
            const d = A.data;
            const bg = [d[0], d[1], d[2]];
            let covered = 0;
            for (let i = 0; i < d.length; i += 4) {
                if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 30) covered++;
            }
            const out = { w: A.width, h: A.height, covered: covered / (d.length / 4) };
            if (b) {
                const e = (await load(b)).data;
                let diff = 0;
                let maxd = 0;
                for (let i = 0; i < d.length; i += 4) {
                    const m = Math.max(Math.abs(d[i] - e[i]), Math.abs(d[i + 1] - e[i + 1]), Math.abs(d[i + 2] - e[i + 2]));
                    if (m > 2) diff++;
                    if (m > maxd) maxd = m;
                }
                out.diffPx = diff;
                out.maxChannelDiff = maxd;
            }
            return out;
        },
        [a, b ?? null],
    );
}

// Motion per frame: the summed change of the 90 edge radii, in CSS px.
const motion = (f, g) => f.r.reduce((s, r, i) => s + Math.abs(r - g.r[i]), 0);
const lab = (f, g) => (f.m.length && g.m.length ? Math.hypot(f.m[0] - g.m[0], f.m[1] - g.m[1], f.m[2] - g.m[2]) : 0);
const q = (xs, p) => (xs.length ? [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(p * xs.length))] : null);
const r4 = (x) => (x == null ? x : Math.round(x * 1e4) / 1e4);

const cells1 = {
    // Row 127 (O-324 a): the canvas's opacity on its first drawn frame with the reveal armed.
    async reveal(ctx, label) {
        return { webgpu: await revealOn(ctx, label, ""), webgl2: await revealOn(ctx, label, "&gl=1") };
    },
    // Row 127 (O-342 j3): a hero mounted paused paints its first frame and holds.
    async mountPaused(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&paused=1&gl=1");
        await sleep(2000);
        const p0 = await page.evaluate(() => window.__bl.paints);
        const ok = await page.evaluate(() => window.__bl.loseRestore(300));
        await sleep(1500);
        const p1 = await page.evaluate(() => window.__bl.paints);
        const s = await shotStats(page, await shot(page));
        return { paintsAtRest: p0, lost: ok, drawsAfterRestore: p1 - p0, coveredAfter: r4(s.covered), status: await status(page), errors };
    },
};
async function revealOn(ctx, label, extra) {
    const { page, errors } = await open(ctx, label, "cfg=defaults" + extra);
    {
        await sleep(1500);
        const r = await page.evaluate(() => ({
            firstPaint: window.__bl.firstPaint,
            after1500: {
                opacity: getComputedStyle(window.__bl.canvas).opacity,
                held: window.__bl.canvas.hasAttribute("data-substrate-reveal-held"),
                reveal: window.__bl.canvas.hasAttribute("data-substrate-reveal"),
            },
        }));
        const st = await status(page);
        await page.close();
        return { ...r, status: st, errors };
    }
}
const cells2 = {
    // Row 127 (O-325 a): a new colour and palette on a running hero, frame by frame.
    async palette(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)");
        await sleep(4000);
        const at = await page.evaluate(() => {
            const b = window.__bl;
            const c2 = "oklch(0.72 0.17 40)";
            const t = performance.now();
            b.setColor(c2);
            b.setStops(b.heroStops(c2));
            return t;
        });
        await sleep(2000);
        const frames = await page.evaluate(() => window.__bl.frames);
        const before = frames.filter((f) => f.t < at && f.t > at - 2000);
        const after = frames.filter((f) => f.t >= at);
        const idle = before.slice(1).map((f, i) => lab(f, before[i]));
        const steps = after.map((f, i) => lab(f, i ? after[i - 1] : before.at(-1)));
        const travel = lab(after.at(-1), before.at(-1));
        const big = steps.filter((s) => s > travel / 5).length;
        const settleIdx = steps.findLastIndex((s) => s > 0.002);
        return {
            idleStep: { p50: r4(q(idle, 0.5)), max: r4(Math.max(...idle)) },
            travel: r4(travel),
            maxStep: r4(Math.max(...steps)),
            maxStepShare: r4(Math.max(...steps) / travel),
            stepsOverFifth: big,
            settleMs: settleIdx >= 0 ? Math.round(after[settleIdx].t - at) : 0,
            first8: steps.slice(0, 8).map(r4),
            status: await status(page),
            errors,
        };
    },

    // Row 127 (O-324 c): pause, then play, on a running hero.
    async pause(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1");
        await sleep(3000);
        const tp = await page.evaluate(() => (window.__bl.setPaused(true), performance.now()));
        await sleep(1500);
        const tr = await page.evaluate(() => (window.__bl.setPaused(false), performance.now()));
        await sleep(1500);
        const frames = await page.evaluate(() => window.__bl.frames);
        const m = frames.slice(1).map((f, i) => ({ t: f.t, d: motion(f, frames[i]) }));
        const win = (a, b) => m.filter((x) => x.t >= a && x.t < b);
        const before = win(tp - 1000, tp).map((x) => x.d);
        const afterPause = win(tp, tr);
        const afterPlay = win(tr, tr + 1500);
        return {
            restMotion: { p50: r4(q(before, 0.5)), max: r4(Math.max(...before)) },
            framesAfterPause: afterPause.length,
            lastFrameAfterPauseMs: afterPause.length ? Math.round(afterPause.at(-1).t - tp) : 0,
            pauseMotion: afterPause.slice(0, 60).map((x) => r4(x.d)),
            playFirst: afterPlay.slice(0, 12).map((x) => ({ ms: Math.round(x.t - tr), d: r4(x.d) })),
            status: await status(page),
            errors,
        };
    },

    // Row 124 (O-342 10): WEBGL_lose_context on the WebGL2 path, paused (color's parked
    // hero) and running; the draws after the restore, and what the canvas shows.
    async loss(ctx, label) {
        const res = {};
        for (const mode of ["paused", "running"]) {
            const { page, errors } = await open(ctx, label, "cfg=hero&gl=1");
            if (mode === "paused") await park(page);
            else await sleep(2500);
            const p0 = await page.evaluate(() => window.__bl.paints);
            const before = await shotStats(page, await shot(page));
            const ok = await page.evaluate(() => window.__bl.loseRestore(300));
            await sleep(1500);
            const p1 = await page.evaluate(() => window.__bl.paints);
            const after = await shotStats(page, await shot(page));
            res[mode] = {
                lost: ok,
                drawsAfterRestore: p1 - p0,
                coveredBefore: r4(before.covered),
                coveredAfter: r4(after.covered),
                status: await status(page),
                errors,
            };
            await page.close();
        }
        return res;
    },

    // Row 209 (O-359 2, O-102): 30 colour moves on a parked hero, each with the root's
    // style dirtied as color's register write does. "pair" repaints as color's HeroBlob
    // does today (a resume and a pause in the next frame); "plain" only sets the colour.
    async layout(ctx, label) {
        const res = {};
        for (const mode of ["pair", "plain"]) {
            const { page, errors } = await open(ctx, label, "cfg=hero&color=oklch(0.62 0.15 250)");
            await park(page);
            const r = await page.evaluate(async (mode) => {
                const b = window.__bl;
                const raf = () => new Promise((res) => requestAnimationFrame(() => res()));
                const g0 = b.gbcr;
                const p0 = b.paints;
                let last = "";
                for (let i = 0; i < 30; i++) {
                    last = `oklch(0.66 0.16 ${(250 + i * 4) % 360})`;
                    document.documentElement.style.setProperty("--bl-register", String(i));
                    b.setColor(last);
                    b.setStops(b.heroStops(last));
                    if (mode === "pair") b.pairNext();
                    await raf();
                    await raf();
                }
                await new Promise((res) => setTimeout(res, 300));
                return { gbcr: b.gbcr - g0, paints: b.paints - p0, last };
            }, mode);
            const core = await page.evaluate(async () => {
                const b = window.__bl;
                // The next frame's core, if one is drawn within 1.5 s (null if none is).
                const c = Promise.race([b.core(), new Promise((r) => setTimeout(() => r(null), 1500))]);
                b.pairNext();
                return c;
            });
            res[mode] = { ...r, coreAfter: core, status: await status(page), errors };
            await page.close();
        }
        return res;
    },

    // Row 126 (O-375 L2): a fresh config object with a larger body and two satellites.
    async config(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1");
        await sleep(3000);
        const at = await page.evaluate(() => {
            window.__bl.canvas0 = window.__bl.canvas;
            const t = performance.now();
            window.__bl.setConfig({ bodyRadius: 0.36, satelliteCount: 2 });
            return t;
        });
        await sleep(2500);
        const r = await page.evaluate((at) => {
            const b = window.__bl;
            const fr = b.frames;
            const med = (xs) => [...xs].sort((p, q) => p - q)[xs.length >> 1];
            const area = (a, z) => med(fr.filter((f) => f.t >= a && f.t < z).map((f) => f.a));
            const now = document.querySelector("[data-testid=goo-blob-canvas]");
            return {
                areaBefore: area(at - 1000, at),
                areaAfter: area(at + 1500, at + 2500),
                sameCanvas: now === b.canvas0,
                framesAfter: fr.filter((f) => f.t >= at).length,
            };
        }, at);
        return { ...r, status: await status(page), errors };
    },

    // Row 125 (O-359 1): a colour drag on the hero, the spectrum swept each frame for 3 s
    // with the excited mood color's scrub sets, against the same hero at rest.
    async drag(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&press=1");
        await sleep(3000);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const t0 = performance.now();
            b.blob.setMood?.("excited");
            await new Promise((res) => {
                const step = () => {
                    const k = (performance.now() - t0) / 3000;
                    if (k >= 1) return res();
                    const c = `oklch(0.66 0.17 ${Math.round((k * 720) % 360)})`;
                    b.setColor(c);
                    b.setStops(b.heroStops(c));
                    requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
            });
            const fr = b.frames;
            const steps = (a, z) => {
                const w = fr.filter((f) => f.t >= a && f.t < z);
                return w.slice(1).map((f, i) => Math.hypot(f.cx - w[i].cx, f.cy - w[i].cy));
            };
            const rest = steps(t0 - 2000, t0);
            const drag = steps(t0, t0 + 3000);
            const max = (xs) => Math.max(...xs);
            const dragW = fr.filter((f) => f.t >= t0 && f.t < t0 + 3000);
            const off = dragW.map((f) => Math.hypot(f.cx, f.cy));
            return {
                restMaxStep: max(rest),
                dragMaxStep: max(drag),
                dragP99Step: [...drag].sort((p, q) => p - q)[Math.floor(drag.length * 0.99)],
                dragMaxOffset: max(off),
                dragFrames: dragW.length,
            };
        });
        return { ...r, status: await status(page), errors };
    },

    // Row 123 (O-360, O-373): a parked hero repainted after a colour change, then two
    // screenshots 1.5 s apart, as color's picker-blob witness takes them.
    async parked(ctx, label) {
        const res = {};
        for (const mode of ["pair", "plain"]) {
            const { page, errors } = await open(ctx, label, "cfg=hero&gl=1");
            await park(page);
            const p0 = await page.evaluate(() => window.__bl.paints);
            await page.evaluate((mode) => {
                const b = window.__bl;
                const c = "oklch(0.7 0.16 30)";
                b.setColor(c);
                b.setStops(b.heroStops(c));
                if (mode === "pair") b.pairNext();
            }, mode);
            await sleep(300);
            const a = await shot(page);
            const p1 = await page.evaluate(() => window.__bl.paints);
            await sleep(1500);
            const b = await shot(page);
            const p2 = await page.evaluate(() => window.__bl.paints);
            const s = await shotStats(page, a, b);
            res[mode] = { repaints: p1 - p0, drawsBetweenShots: p2 - p1, ...s, status: await status(page), errors };
            await page.close();
        }
        return res;
    },

    // Row 123 (O-360, O-373): color's hover witness on a parked hero: the pointer moves
    // onto the bead, then three shots 1.5 s apart, with and without a press surface.
    async hover(ctx, label) {
        const res = {};
        for (const press of [false, true]) {
            const { page, errors } = await open(ctx, label, `cfg=hero&gl=1${press ? "&press=1" : ""}`);
            await park(page);
            const box = await page.locator("[data-testid=goo-blob-canvas]").boundingBox();
            const p0 = await page.evaluate(() => window.__bl.paints);
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
            await sleep(50);
            const a = await shot(page);
            await sleep(1500);
            const b = await shot(page);
            await sleep(1500);
            const c = await shot(page);
            const p1 = await page.evaluate(() => window.__bl.paints);
            const ab = await shotStats(page, a, b);
            const bc = await shotStats(page, b, c);
            const filt = await page.evaluate(() => getComputedStyle(document.querySelector(".goo-blob-wrapper")).transitionDuration);
            res[press ? "press" : "noPress"] = {
                draws: p1 - p0,
                diff1: { px: ab.diffPx, max: ab.maxChannelDiff },
                diff2: { px: bc.diffPx, max: bc.maxChannelDiff },
                wrapperTransition: filt,
                errors,
            };
            await page.close();
        }
        return res;
    },

    // Row 122: which input the core paints. The hue-150 seed three ways: as given; the
    // base colour swapped for its gamut-mapped colour (the palette kept); the palette
    // swapped for the mapped colour's (the base kept).
    async chromaSplit(ctx, label) {
        const seed = "oklch(0.65 0.3 150)";
        const res = {};
        for (const mode of ["given", "baseMapped", "stopsMapped"]) {
            const { page, errors } = await open(ctx, label, `cfg=hero&gl=1&color=${encodeURIComponent(seed)}`);
            await sleep(3000);
            await page.evaluate(([mode, seed]) => {
                const b = window.__bl;
                const t = b.stages(seed).target;
                const mapped = `oklch(${t.L} ${t.C} ${t.h})`;
                if (mode === "baseMapped") b.setColor(mapped);
                if (mode === "stopsMapped") b.setStops(b.heroStops(mapped));
            }, [mode, seed]);
            await sleep(3100);
            const core = await page.evaluate(() =>
                Promise.race([window.__bl.core(), new Promise((r) => setTimeout(() => r(null), 1500))]),
            );
            res[mode] = { core, errors };
            await page.close();
        }
        return res;
    },

    // Row 122 (O-360, O-373): the painted core of the hero on the WebGL2 path at 6.1 s,
    // for color's three seeds, beside the stages that colour passes through.
    async chroma(ctx, label) {
        const res = {};
        for (const seed of ["lab(92% 88.8 20)", "oklch(0.65 0.3 150)", "oklch(0.55 0.37 328)"]) {
            const { page, errors } = await open(ctx, label, `cfg=hero&gl=1&color=${encodeURIComponent(seed)}`);
            await sleep(6100);
            const r = await page.evaluate(async (seed) => {
                const b = window.__bl;
                const core = await Promise.race([b.core(), new Promise((r) => setTimeout(() => r(null), 1500))]);
                return { core, stages: b.stages(seed) };
            }, seed);
            res[seed] = { ...r, status: await status(page), errors };
            await page.close();
        }
        return res;
    },
};

const cells = { ...cells1, ...cells2 };
const result = { engine, at: new Date().toISOString(), cells: {} };
const browser = await launch();
try {
    result.browserVersion = browser.version();
    for (const cell of cellArg.split(",")) {
        for (const label of labelArg.split(",")) {
            const ctx = await browser.newContext({
                viewport: { width: 1440, height: 900 },
                deviceScaleFactor: 2,
                colorScheme: "light",
                reducedMotion: "no-preference",
            });
            try {
                const t = Date.now();
                const r = await cells[cell](ctx, label);
                result.cells[`${cell}:${label}`] = r;
                const brief = JSON.stringify(r, (k, v) => (k === "status" || k === "stops" ? undefined : v));
                console.log(`${engine} ${cell} ${label} (${Math.round((Date.now() - t) / 1000)} s): ${brief.slice(0, 900)}`);
            } catch (e) {
                result.cells[`${cell}:${label}`] = { failed: String(e) };
                console.log(`${engine} ${cell} ${label}: FAILED ${e}`);
            } finally {
                await ctx.close();
            }
            writeFileSync(out, JSON.stringify(result, null, 1));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
