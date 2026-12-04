// probe-r2.mjs: round 2's cells, on the lane's page (tools/app/Page.vue) as tools/build.sh
// builds it. One browser per run, a new context per cell and build, each context and the
// browser closed in finally. 1440 x 900 at DPR 2.
//
//   node probe-r2.mjs <port> <chromium|chromium-gpu|webkit> <out.json> <labels> <cells> [reduce] [dark]
//
// "chromium" is the default headless shell (SwiftShader), the tier on which color parks
// its hero. "chromium-gpu" is full Chrome for Testing (channel "chromium") with ANGLE on
// Metal, for the pause cell's frame timings: the headless shell paints on SwiftShader.
// Run through tools/run.sh under the guard (WebKit with --exclusive webkit).
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, labelArg, cellArg, rmArg, darkArg] = process.argv.slice(2);
const reduce = rmArg === "reduce";
const dark = darkArg === "dark";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r4 = (n) => Math.round(n * 1e4) / 1e4;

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
    await page.goto(`http://127.0.0.1:${port}/${label}/?bl=1&${query}${dark ? "&dark=1" : ""}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__blReady === true, null, { timeout: 20000 });
    await page.waitForFunction(() => window.__bl.paints > 0, null, { timeout: 20000 });
    return { page, errors };
}
const status = (page) => page.evaluate(() => window.__bl.status.at(-1));

// The paints and long tasks after color's software-tier park: the running hero paused
// two seconds after mount. `hogMs` holds the main thread that long in every animation
// frame, so each frame takes about as long as color measured on its tier (83 ms of raster
// a frame). CPU throttling does not reach SwiftShader's raster, which runs in the GPU
// process, so the frame's cost is put on the main thread instead.
async function swparkWith(ctx, label, hogMs) {
    const { page, errors } = await open(ctx, label, "cfg=hero&gl=1");
    if (hogMs)
        await page.evaluate((ms) => {
            const hog = () => {
                const t = performance.now();
                while (performance.now() - t < ms);
                requestAnimationFrame(hog);
            };
            requestAnimationFrame(hog);
        }, hogMs);
    await sleep(2000);
    const r = await page.evaluate(async () => {
        const b = window.__bl;
        const long = [];
        const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => long.push(e.duration)));
        try { po.observe({ type: "longtask", buffered: false }); } catch { /* no longtask */ }
        // The interval of the frames before the pause.
        const iv = [];
        let last = 0;
        const c = b.canvas;
        const onBefore = () => { const t = performance.now(); if (last) iv.push(t - last); last = t; };
        c.addEventListener("glass-field-paint", onBefore);
        await new Promise((res) => setTimeout(res, 600));
        c.removeEventListener("glass-field-paint", onBefore);
        const t = performance.now();
        const p0 = b.paints;
        const stamps = [];
        const onP = () => stamps.push(Math.round(performance.now() - t));
        c.addEventListener("glass-field-paint", onP);
        b.setPaused(true);
        await new Promise((res) => setTimeout(res, 1500));
        c.removeEventListener("glass-field-paint", onP);
        po.disconnect();
        iv.sort((x, y) => x - y);
        return {
            frameMsBefore: iv.length ? Math.round(iv[Math.floor(iv.length / 2)]) : null,
            paintsAfterPause: b.paints - p0,
            lastPaintMs: stamps.at(-1) ?? null,
            longTasks: long.length,
            longTaskMs: Math.round(long.reduce((s, d) => s + d, 0)),
        };
    });
    return { hogMs: hogMs ?? 0, ...r, status: await status(page), errors };
}

const cells = {
    swpark: (ctx, label) => swparkWith(ctx, label, 0),
    swparkSlow: (ctx, label) => swparkWith(ctx, label, 80),

    // K1: a new colour across the wheel on a running hero; the body's mean chroma on each
    // drawn frame (the critic's cell).
    async palette(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)");
        await sleep(2500);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const n0 = b.frames.length;
            const p0 = b.paints;
            const c2 = "oklch(0.72 0.17 40)";
            b.setColor(c2);
            b.setStops(b.heroStops(c2));
            await new Promise((res) => setTimeout(res, 1500));
            const fr = b.frames.slice(n0 - 1);
            const d = (f, g) => (f.m.length && g.m.length ? Math.hypot(f.m[0] - g.m[0], f.m[1] - g.m[1], f.m[2] - g.m[2]) : 0);
            const steps = fr.slice(1).map((f, i) => d(f, fr[i]));
            const path = steps.reduce((s, x) => s + x, 0);
            const chroma = fr.map((f) => (f.m.length ? Math.hypot(f.m[1], f.m[2]) : null)).filter((c) => c !== null);
            const after = chroma.at(-1);
            return {
                paintsAfter: b.paints - p0,
                chord: fr.length > 1 ? d(fr.at(-1), fr[0]) : 0,
                path,
                largestStep: steps.length ? Math.max(...steps) : 0,
                chromaBefore: chroma[0] ?? null,
                chromaMin: chroma.length ? Math.min(...chroma) : null,
                chromaAfter: after ?? null,
                framesBelowAfter: chroma.filter((c) => c < after - 0.005).length,
                chromaSeries: chroma.slice(0, 40),
            };
        });
        const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "number" ? r4(v) : Array.isArray(v) ? v.map(r4) : v]));
        return { ...round(r), status: await status(page), errors };
    },

    // K3: a parked hero whose colour changes while its tab is hidden. Paints while hidden,
    // paints after the tab returns, and the body's mean colour before and after.
    async tabReturn(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)");
        await sleep(2000);
        await page.evaluate(() => window.__bl.setPaused(true));
        await sleep(800);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const flip = (hidden) => {
                Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
                Object.defineProperty(document, "visibilityState", { configurable: true, get: () => (hidden ? "hidden" : "visible") });
                document.dispatchEvent(new Event("visibilitychange"));
            };
            const m0 = b.frames.at(-1)?.m ?? [];
            flip(true);
            const p0 = b.paints;
            const c2 = "oklch(0.72 0.17 40)";
            b.setColor(c2);
            b.setStops(b.heroStops(c2));
            await new Promise((res) => setTimeout(res, 500));
            const hiddenPaints = b.paints - p0;
            flip(false);
            const p1 = b.paints;
            await new Promise((res) => setTimeout(res, 600));
            const paintsAfterReturn = b.paints - p1;
            const m1 = b.frames.at(-1)?.m ?? [];
            // a return with no change
            flip(true);
            await new Promise((res) => setTimeout(res, 200));
            flip(false);
            const p2 = b.paints;
            await new Promise((res) => setTimeout(res, 400));
            const chroma = (m) => (m.length ? Math.hypot(m[1], m[2]) : null);
            const hue = (m) => (m.length ? ((Math.atan2(m[2], m[1]) * 180) / Math.PI + 360) % 360 : null);
            return {
                hiddenPaints,
                paintsAfterReturn,
                paintsAfterPlainReturn: b.paints - p2,
                hueBefore: hue(m0),
                hueAfter: hue(m1),
                chromaAfter: chroma(m1),
            };
        });
        const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "number" ? r4(v) : v]));
        return { ...round(r), status: await status(page), errors };
    },

    // 127c: the hero paused at 3 s and played at 4.5 s. Motion is the summed change of the
    // 90 edge radii between frames (px).
    async pause(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1");
        await sleep(3000);
        const tp = await page.evaluate(() => (window.__bl.setPaused(true), performance.now()));
        await sleep(1500);
        const tr = await page.evaluate(() => (window.__bl.setPaused(false), performance.now()));
        await sleep(1500);
        const frames = await page.evaluate(() => window.__bl.frames);
        const motion = (f, g) => f.r.reduce((s, v, i) => s + Math.abs(v - g.r[i]), 0);
        const m = frames.slice(1).map((f, i) => ({ t: f.t, d: motion(f, frames[i]) }));
        const win = (a, b) => m.filter((x) => x.t >= a && x.t < b);
        const before = win(tp - 1000, tp).map((x) => x.d).sort((a, b) => a - b);
        const iv = frames.slice(1).filter((f) => f.t >= tp - 1000 && f.t < tp).map((f, i, arr) => (i ? f.t - arr[i - 1].t : null)).filter((x) => x !== null).sort((a, b) => a - b);
        const afterPause = win(tp, tr);
        const afterPlay = win(tr, tr + 1500);
        return {
            frameMsBefore: iv.length ? r4(iv[Math.floor(iv.length / 2)]) : null,
            restMotion: { p50: r4(before[Math.floor(before.length / 2)] ?? 0), max: r4(before.at(-1) ?? 0) },
            framesAfterPause: afterPause.length,
            lastFrameAfterPauseMs: afterPause.length ? Math.round(afterPause.at(-1).t - tp) : 0,
            pauseMotion: afterPause.slice(0, 40).map((x) => r4(x.d)),
            playFirst: afterPlay.slice(0, 12).map((x) => ({ ms: Math.round(x.t - tr), d: r4(x.d) })),
            status: await status(page),
            errors,
        };
    },

    // 127a under a scheme flip: a Blob whose colour is a token re-resolves when the page
    // flips its scheme. Frames over which the body's mean colour moves, its largest step
    // against the path, and the lowest chroma on the way.
    async schemeFlip(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=defaults&rec=1&color=var(--foreground)");
        // The body paints its palette, so the palette is made of tokens too.
        await page.evaluate(() => window.__bl.setStops(["var(--foreground)", "var(--primary)"]));
        await sleep(2500);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const n0 = b.frames.length;
            document.documentElement.classList.toggle("dark");
            await new Promise((res) => setTimeout(res, 1500));
            const fr = b.frames.slice(n0 - 1);
            const d = (f, g) => (f.m.length && g.m.length ? Math.hypot(f.m[0] - g.m[0], f.m[1] - g.m[1], f.m[2] - g.m[2]) : 0);
            const steps = fr.slice(1).map((f, i) => d(f, fr[i]));
            const moving = steps.filter((s) => s > 0.002).length;
            const chroma = fr.map((f) => (f.m.length ? Math.hypot(f.m[1], f.m[2]) : 1));
            return {
                frames: fr.length,
                framesMoving: moving,
                path: steps.reduce((s, x) => s + x, 0),
                largestStep: steps.length ? Math.max(...steps) : 0,
                chromaBefore: chroma[0],
                chromaMin: Math.min(...chroma),
                chromaAfter: chroma.at(-1),
            };
        });
        const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "number" ? r4(v) : v]));
        return { ...round(r), status: await status(page), errors };
    },
};

const browser = await launch();
const result = { engine, reduce, dark, at: new Date().toISOString(), cells: {} };
try {
    for (const cell of cellArg.split(",")) {
        for (const label of labelArg.split(",")) {
            const ctx = await browser.newContext({
                viewport: { width: 1440, height: 900 },
                deviceScaleFactor: 2,
                colorScheme: dark ? "dark" : "light",
                reducedMotion: reduce ? "reduce" : "no-preference",
            });
            try {
                result.cells[`${cell}:${label}`] = await cells[cell](ctx, label);
            } catch (e) {
                result.cells[`${cell}:${label}`] = { failed: String(e) };
            } finally {
                await ctx.close();
            }
            console.log(cell, label, JSON.stringify(result.cells[`${cell}:${label}`]).slice(0, 500));
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
