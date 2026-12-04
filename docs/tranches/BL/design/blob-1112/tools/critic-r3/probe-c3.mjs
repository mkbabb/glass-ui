// probe-c3.mjs: the round 3 critic's browser cells on the lane's page (tools/app/Page.vue),
// served from trees/dist by tools/run.sh. One browser per run, a new context per cell and
// label, each context and the browser closed in finally. 1440 x 900 at DPR 2.
//
//   node probe-c3.mjs <port> <chromium|webkit> <out.json> <labels> <cell@settings,...>
//
// settings: "light" or "dark", "+back" (a light context whose page starts with .dark),
// "+reduce", "+gl" (the page hides WebGPU), "+fall" (an
// init script gives the page a WebGPU entry point whose adapter request resolves null,
// the host the substrate's own test names: headless, SwiftShader, blocklisted, or a
// device acquire that times out; the Blob then falls from WebGPU to WebGL2).
//
// An init script counts every glass-field-paint on the document in the capture phase, so
// the frame a Blob draws at arm under Reduce Motion (before the page's own listener is
// attached) is counted, and records the canvas's opacity on that first frame.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, labelArg, cellArg] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r4 = (n) => (typeof n === "number" ? Math.round(n * 1e4) / 1e4 : n);

function init(fall) {
    const c3 = { paints: 0, first: null, gpuNative: !!navigator.gpu, fall };
    window.__c3 = c3;
    document.addEventListener(
        "glass-field-paint",
        (e) => {
            c3.paints++;
            if (!c3.first && e.target instanceof Element) {
                c3.first = {
                    opacity: getComputedStyle(e.target).opacity,
                    held: e.target.hasAttribute("data-substrate-reveal-held"),
                    reveal: e.target.hasAttribute("data-substrate-reveal"),
                };
            }
        },
        true,
    );
    if (fall) {
        const requestAdapter = async () => null;
        if (navigator.gpu) {
            try {
                Object.defineProperty(navigator.gpu, "requestAdapter", { value: requestAdapter, configurable: true });
            } catch {
                Object.defineProperty(navigator, "gpu", { value: { requestAdapter, getPreferredCanvasFormat: () => "bgra8unorm" }, configurable: true });
            }
        } else {
            Object.defineProperty(navigator, "gpu", { value: { requestAdapter, getPreferredCanvasFormat: () => "bgra8unorm" }, configurable: true });
        }
    }
}

async function open(ctx, label, query, s) {
    await ctx.addInitScript(init, !!s.fall);
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.mouse.move(5, 5);
    const q = `${query}${s.dark || s.back ? "&dark=1" : ""}${s.gl ? "&gl=1" : ""}`;
    await page.goto(`http://127.0.0.1:${port}/${label}/?bl=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__blReady === true, null, { timeout: 20000 });
    await page.waitForFunction(() => window.__c3.paints > 0, null, { timeout: 20000 });
    return { page, errors };
}
const status = (page) => page.evaluate(() => ({ last: window.__bl.status.at(-1), all: window.__bl.status.map((x) => `${x.phase}:${x.engine}`) }));
const c3 = (page) => page.evaluate(() => ({ paints: window.__c3.paints, first: window.__c3.first, gpuNative: window.__c3.gpuNative }));
// A wake that changes nothing (the same stops, a fresh array), so a Blob under Reduce
// Motion draws one recorded frame to measure the next against.
const nudge = (page) => page.evaluate(() => window.__bl.setStops(window.__bl.heroStops(window.__blColor ?? "oklch(0.62 0.15 250)")));
const motion = (f, g) => f.r.reduce((x, v, i) => x + Math.abs(v - g.r[i]), 0);

const cells = {
    // 209 on the fall path: a Blob mounted paused, then played, paused and played again.
    async mountPaused(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&paused=1", s);
        await sleep(2500);
        const p0 = (await c3(page)).paints;
        await page.evaluate(() => window.__bl.setPaused(false));
        await sleep(1500);
        const p1 = (await c3(page)).paints;
        await page.evaluate(() => window.__bl.setPaused(true));
        await sleep(800);
        const p2 = (await c3(page)).paints;
        await page.evaluate(() => window.__bl.setPaused(false));
        await sleep(1000);
        const p3 = (await c3(page)).paints;
        const info = await c3(page);
        return {
            gpuNative: info.gpuNative,
            paintsWhileMountedPaused: p0,
            paintsAfterPlay: p1 - p0,
            paintsWhilePausedAgain: p2 - p1,
            paintsAfterSecondPlay: p3 - p2,
            status: await status(page),
            errors,
        };
    },

    // 127c under Reduce Motion: frames after a pause, and the play's first frame against
    // the frame before the pause (summed change of the 90 edge radii, px).
    async pause(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1", s);
        await sleep(2000);
        if (s.reduce) {
            await nudge(page);
            await sleep(300);
        }
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const wait = (ms) => new Promise((res) => setTimeout(res, ms));
            const n0 = b.frames.length;
            const p0 = window.__c3.paints;
            const tp = performance.now();
            b.setPaused(true);
            await wait(900);
            const p1 = window.__c3.paints;
            const n1 = b.frames.length;
            const tr = performance.now();
            b.setPaused(false);
            await wait(1200);
            return { n0, n1, p0, p1, p2: window.__c3.paints, tp, tr, frames: b.frames };
        });
        const before = r.frames[r.n0 - 1];
        const lastPaused = r.frames[r.n1 - 1];
        const afterPlay = r.frames.slice(r.n1);
        const pauseFrames = r.frames.slice(r.n0, r.n1);
        return {
            framesAfterPause: r.p1 - r.p0,
            lastPauseFrameMs: pauseFrames.length ? Math.round(pauseFrames.at(-1).t - r.tp) : 0,
            paintsAfterPlay: r.p2 - r.p1,
            playFirst: afterPlay.length && lastPaused ? r4(motion(afterPlay[0], lastPaused)) : null,
            playFirstVsBeforePause: afterPlay.length && before ? r4(motion(afterPlay[0], before)) : null,
            recorded: r.frames.length,
            status: await status(page),
            errors,
        };
    },

    // 127a: a colour across the wheel on a running hero (and under Reduce Motion).
    async palette(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)", s);
        await sleep(2500);
        if (s.reduce) {
            await nudge(page);
            await sleep(300);
        }
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const n0 = b.frames.length;
            const p0 = window.__c3.paints;
            const c2 = "oklch(0.72 0.17 40)";
            b.setColor(c2);
            b.setStops(b.heroStops(c2));
            await new Promise((res) => setTimeout(res, 1600));
            const fr = b.frames.slice(Math.max(0, n0 - 1));
            const d = (f, g) => (f.m.length && g.m.length ? Math.hypot(f.m[0] - g.m[0], f.m[1] - g.m[1], f.m[2] - g.m[2]) : 0);
            const steps = fr.slice(1).map((f, i) => d(f, fr[i]));
            const chroma = fr.map((f) => (f.m.length ? Math.hypot(f.m[1], f.m[2]) : null)).filter((c) => c !== null);
            const hue = (f) => (f?.m?.length ? ((Math.atan2(f.m[2], f.m[1]) * 180) / Math.PI + 360) % 360 : null);
            const after = chroma.at(-1);
            return {
                paintsAfter: window.__c3.paints - p0,
                framesRecorded: fr.length,
                path: steps.reduce((x, y) => x + y, 0),
                chord: fr.length ? d(fr[0], fr.at(-1)) : null,
                largestStep: steps.length ? Math.max(...steps) : 0,
                chromaBefore: chroma[0] ?? null,
                chromaMin: chroma.length ? Math.min(...chroma) : null,
                chromaAfter: after ?? null,
                framesBelowAfter: chroma.filter((c) => c < after - 0.005).length,
                framesMoving: steps.filter((x) => x > 0.002).length,
                hueBefore: hue(fr[0]),
                hueAfter: hue(fr.at(-1)),
            };
        });
        for (const k of Object.keys(r)) r[k] = r4(r[k]);
        return { ...r, status: await status(page), errors };
    },

    // 127a (S2): the running hero paused, and 120 ms later given a colour across the wheel.
    async pauseColor(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)", s);
        await sleep(3000);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const wait = (ms) => new Promise((res) => setTimeout(res, ms));
            b.setPaused(true);
            await wait(120);
            const n0 = b.frames.length;
            const p0 = window.__c3.paints;
            const c2 = "oklch(0.72 0.17 40)";
            b.setColor(c2);
            b.setStops(b.heroStops(c2));
            await wait(1500);
            const fr = b.frames.slice(n0 - 1);
            const paintsAfterChange = window.__c3.paints - p0;
            b.setPaused(false);
            await wait(2500);
            const ref = b.frames.at(-1).m;
            const dist = (f, g) => (f.length && g.length ? Math.hypot(f[0] - g[0], f[1] - g[1], f[2] - g[2]) : 0);
            const mo = (f, g) => f.r.reduce((x, v, i) => x + Math.abs(v - g.r[i]), 0);
            const steps = fr.slice(1).map((f, i) => ({ c: dist(f.m, fr[i].m), d: mo(f, fr[i]), t: f.t - fr[0].t }));
            const moving = steps.filter((x) => x.d > 0.5);
            const still = steps.filter((x) => x.d <= 0.5);
            return {
                paintsAfterChange,
                chord: dist(fr[0].m, ref),
                largestStepWhileMoving: moving.length ? Math.max(...moving.map((x) => x.c)) : 0,
                largestStepWhileStill: still.length ? Math.max(...still.map((x) => x.c)) : 0,
                frames: steps.map((x) => [Math.round(x.t), +x.c.toFixed(4), +x.d.toFixed(2)]),
                restToPlay: dist(fr.at(-1).m, ref),
            };
        });
        return { ...r, status: await status(page), errors };
    },

    // 127a under a scheme flip: a token colour and token stops. "back" starts the page
    // dark (the .dark class in a light context) and removes it: the dark-to-light flip.
    async schemeFlip(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=defaults&rec=1&color=var(--foreground)", s);
        await page.evaluate(() => window.__bl.setStops(["var(--foreground)", "var(--primary)"]));
        await sleep(2500);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const n0 = b.frames.length;
            const wasDark = document.documentElement.classList.contains("dark");
            document.documentElement.classList.toggle("dark");
            await new Promise((res) => setTimeout(res, 1600));
            const fr = b.frames.slice(n0 - 1);
            const d = (f, g) => (f.m.length && g.m.length ? Math.hypot(f.m[0] - g.m[0], f.m[1] - g.m[1], f.m[2] - g.m[2]) : 0);
            const steps = fr.slice(1).map((f, i) => d(f, fr[i]));
            const chroma = fr.map((f) => (f.m.length ? Math.hypot(f.m[1], f.m[2]) : 1));
            return {
                from: wasDark ? "dark" : "light",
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
        for (const k of Object.keys(r)) r[k] = r4(r[k]);
        return { ...r, status: await status(page), errors };
    },

    // 127b: the canvas's opacity on its first drawn frame (the init script's capture).
    async reveal(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=defaults", s);
        await sleep(1500);
        const info = await c3(page);
        const later = await page.evaluate(() => {
            const c = document.querySelector("[data-testid=goo-blob-canvas]");
            return c ? { opacity: getComputedStyle(c).opacity, held: c.hasAttribute("data-substrate-reveal-held"), reveal: c.hasAttribute("data-substrate-reveal") } : null;
        });
        return { first: info.first, at1500: later, paints: info.paints, status: await status(page), errors };
    },
};

async function launch() {
    if (engine === "webkit") return webkit.launch();
    return chromium.launch();
}

const browser = await launch();
const result = { engine, at: new Date().toISOString(), version: browser.version(), cells: {} };
try {
    for (const token of cellArg.split(",")) {
        const [cell, set = "light"] = token.split("@");
        const s = {
            dark: set.includes("dark"),
            reduce: set.includes("reduce"),
            gl: set.includes("gl"),
            fall: set.includes("fall"),
            back: set.includes("back"),
        };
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
                result.cells[key] = { failed: String(e).slice(0, 400) };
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
