// probe-c2.mjs: critic round 2's browser cells on the lane's page (tools/app/Page.vue).
// One browser per run, a new context per cell and label, each context and the browser
// closed in finally. 1440 x 900 at DPR 2.
//
//   node probe-c2.mjs <port> <chromium|chromium-gpu|webkit> <out.json> <labels> <cell@settings,...>
//
// settings: "light" or "dark", plus "+reduce" and "+gl" (the WebGL2 path).
// "chromium-gpu" is full Chrome for Testing (channel "chromium") with ANGLE on Metal: the
// Blob's WebGPU path and its pipeline-validation probe run only there, not in the
// headless shell. Run through tools/run.sh under the guard (WebKit: --exclusive webkit).
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, labelArg, cellArg] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r4 = (n) => Math.round(n * 1e4) / 1e4;
const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "number" ? r4(v) : Array.isArray(v) ? v.map((x) => (typeof x === "number" ? r4(x) : x)) : v]));

async function launch() {
    if (engine === "webkit") return webkit.launch();
    if (engine === "chromium-gpu")
        return chromium.launch({
            channel: "chromium",
            args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-webgpu"],
        });
    return chromium.launch();
}

async function open(ctx, label, query, s) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.mouse.move(5, 5);
    const q = `${query}${s.dark ? "&dark=1" : ""}${s.gl ? "&gl=1" : ""}`;
    await page.goto(`http://127.0.0.1:${port}/${label}/?bl=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__blReady === true, null, { timeout: 20000 });
    await page.waitForFunction(() => window.__bl.paints > 0, null, { timeout: 20000 });
    return { page, errors };
}
const status = (page) => page.evaluate(() => window.__bl.status.at(-1));

const cells = {
    // 127a: a colour across the wheel on a running hero; the body's mean chroma per frame.
    async palette(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)", s);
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
            const chroma = fr.map((f) => (f.m.length ? Math.hypot(f.m[1], f.m[2]) : null)).filter((c) => c !== null);
            const after = chroma.at(-1);
            return {
                paintsAfter: b.paints - p0,
                path: steps.reduce((x, y) => x + y, 0),
                largestStep: steps.length ? Math.max(...steps) : 0,
                chromaBefore: chroma[0] ?? null,
                chromaMin: chroma.length ? Math.min(...chroma) : null,
                chromaAfter: after ?? null,
                framesBelowAfter: chroma.filter((c) => c < after - 0.005).length,
                framesMoving: steps.filter((x) => x > 0.002).length,
            };
        });
        return { ...round(r), status: await status(page), errors };
    },

    // 127a under a scheme flip: tokens for the colour and the stops.
    async schemeFlip(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=defaults&rec=1&color=var(--foreground)", s);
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
            const chroma = fr.map((f) => (f.m.length ? Math.hypot(f.m[1], f.m[2]) : 1));
            return {
                frames: fr.length,
                framesMoving: steps.filter((x) => x > 0.002).length,
                path: steps.reduce((x, y) => x + y, 0),
                largestStep: steps.length ? Math.max(...steps) : 0,
                chromaBefore: chroma[0],
                chromaMin: Math.min(...chroma),
                chromaAfter: chroma.at(-1),
                Lbefore: fr[0]?.m?.[0] ?? null,
                Lafter: fr.at(-1)?.m?.[0] ?? null,
            };
        });
        return { ...round(r), status: await status(page), errors };
    },

    // 209 (K3): a parked hero whose colour changes while its tab is hidden.
    async tabReturn(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)", s);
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
            flip(true);
            await new Promise((res) => setTimeout(res, 200));
            flip(false);
            const p2 = b.paints;
            await new Promise((res) => setTimeout(res, 400));
            const hue = (m) => (m.length ? ((Math.atan2(m[2], m[1]) * 180) / Math.PI + 360) % 360 : null);
            return { hiddenPaints, paintsAfterReturn, paintsAfterPlainReturn: b.paints - p2, hueBefore: hue(m0), hueAfter: hue(m1) };
        });
        return { ...round(r), status: await status(page), errors };
    },

    // 127c: the hero paused at 3 s and played at 4.5 s; motion is the summed change of the
    // 90 edge radii between frames (px).
    async pause(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1", s);
        await sleep(3000);
        const tp = await page.evaluate(() => (window.__bl.setPaused(true), performance.now()));
        await sleep(1500);
        const tr = await page.evaluate(() => (window.__bl.setPaused(false), performance.now()));
        await sleep(1500);
        const frames = await page.evaluate(() => window.__bl.frames);
        const motion = (f, g) => f.r.reduce((x, v, i) => x + Math.abs(v - g.r[i]), 0);
        const m = frames.slice(1).map((f, i) => ({ t: f.t, d: motion(f, frames[i]) }));
        const win = (a, b) => m.filter((x) => x.t >= a && x.t < b);
        const afterPause = win(tp, tr);
        const afterPlay = win(tr, tr + 1500);
        return {
            framesAfterPause: afterPause.length,
            lastFrameAfterPauseMs: afterPause.length ? Math.round(afterPause.at(-1).t - tp) : 0,
            pauseMotion: afterPause.slice(0, 30).map((x) => r4(x.d)),
            playFirst: afterPlay.slice(0, 8).map((x) => ({ ms: Math.round(x.t - tr), d: r4(x.d) })),
            framesAfterPlay: afterPlay.length,
            status: await status(page),
            errors,
        };
    },

    // 209's third fault: a Blob mounted paused, then played. Paints while paused, and
    // paints in the 1.5 s after the play.
    async mountPaused(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&paused=1", s);
        await sleep(2500);
        const p0 = await page.evaluate(() => window.__bl.paints);
        await page.evaluate(() => window.__bl.setPaused(false));
        await sleep(1500);
        const p1 = await page.evaluate(() => window.__bl.paints);
        await page.evaluate(() => window.__bl.setPaused(true));
        await sleep(800);
        const p2 = await page.evaluate(() => window.__bl.paints);
        await page.evaluate(() => window.__bl.setPaused(false));
        await sleep(1000);
        const p3 = await page.evaluate(() => window.__bl.paints);
        return { paintsWhileMountedPaused: p0, paintsAfterPlay: p1 - p0, paintsAfterSecondPlay: p3 - p2, status: await status(page), errors };
    },
};

const browser = await launch();
const result = { engine, at: new Date().toISOString(), cells: {} };
try {
    for (const token of cellArg.split(",")) {
        const [cell, set = "light"] = token.split("@");
        const s = { dark: set.includes("dark"), reduce: set.includes("reduce"), gl: set.includes("gl") };
        for (const label of labelArg.split(",")) {
            const ctx = await browser.newContext({
                viewport: { width: 1440, height: 900 },
                deviceScaleFactor: 2,
                colorScheme: s.dark ? "dark" : "light",
                reducedMotion: s.reduce ? "reduce" : "no-preference",
            });
            const key = `${token}:${label}`;
            try {
                result.cells[key] = await cells[cell](ctx, label, s);
            } catch (e) {
                result.cells[key] = { failed: String(e) };
            } finally {
                await ctx.close();
            }
            console.log(key, JSON.stringify(result.cells[key]).slice(0, 600));
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
