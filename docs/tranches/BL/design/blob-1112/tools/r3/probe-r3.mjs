// probe-r3.mjs: round 3's browser cells on the lane's page (tools/app/Page.vue). One
// browser per run, a new context per cell and label, each context and the browser closed
// in finally. 1440 x 900 at DPR 2.
//
//   node probe-r3.mjs <port> <chromium|chromium-gpu|webkit> <out.json> <labels> <cell@settings,...>
//
// settings: "light" or "dark", plus "+reduce" and "+gl" (the WebGL2 path).
// "chromium-gpu" is full Chrome for Testing (channel "chromium") with ANGLE on Metal. It is
// needed here because the Blob's WebGPU path, and with it the pipeline-validation probe
// whose park the mounted-paused cell reads, runs only there, not in the headless shell.
// Run through tools/run.sh under the guard (WebKit: --exclusive webkit).
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, labelArg, cellArg] = process.argv.slice(2);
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
    // 209 (K3): a Blob mounted paused, then played. Paints while paused, in the 1.5 s
    // after the play, and after a second pause and play.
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
        return { paintsWhileMountedPaused: p0, paintsAfterPlay: p1 - p0, paintsWhilePausedAgain: p2 - p1, paintsAfterSecondPlay: p3 - p2, status: await status(page), errors };
    },

    // 127c (K2): the hero paused at 3 s and played at 4.5 s; motion is the summed change
    // of the 90 edge radii between frames (px). The frame intervals before the pause give
    // the loop's pace.
    async pause(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1", s);
        await sleep(3000);
        const tp = await page.evaluate(() => (window.__bl.setPaused(true), performance.now()));
        await sleep(1500);
        const tr = await page.evaluate(() => (window.__bl.setPaused(false), performance.now()));
        await sleep(1500);
        const frames = await page.evaluate(() => window.__bl.frames);
        const motion = (f, g) => f.r.reduce((x, v, i) => x + Math.abs(v - g.r[i]), 0);
        const m = frames.slice(1).map((f, i) => ({ t: f.t, dt: f.t - frames[i].t, d: motion(f, frames[i]) }));
        const win = (a, b) => m.filter((x) => x.t >= a && x.t < b);
        const before = win(tp - 500, tp).map((x) => x.dt).sort((a, b) => a - b);
        const afterPause = win(tp, tr);
        const afterPlay = win(tr, tr + 1500);
        return {
            medianFrameMsBefore: before[before.length >> 1] ?? null,
            framesAfterPause: afterPause.length,
            lastFrameAfterPauseMs: afterPause.length ? Math.round(afterPause.at(-1).t - tp) : 0,
            pauseMotion: afterPause.slice(0, 12).map((x) => r4(x.d)),
            playFirst: afterPlay.slice(0, 6).map((x) => ({ ms: Math.round(x.t - tr), d: r4(x.d) })),
            framesAfterPlay: afterPlay.length,
            status: await status(page),
            errors,
        };
    },

    // 127c over 209 (K3): the boot. The summed motion of the 90 edge radii in the first
    // 250 ms of drawn frames against 1 to 1.5 s later; a boot eased in from rest reads
    // near 0 at first.
    async boot(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1", s);
        await sleep(1800);
        const frames = await page.evaluate(() => window.__bl.frames);
        const motion = (f, g) => f.r.reduce((x, v, i) => x + Math.abs(v - g.r[i]), 0);
        const t0 = frames[0]?.t ?? 0;
        const m = frames.slice(1).map((f, i) => ({ t: f.t - t0, d: motion(f, frames[i]) }));
        const mean = (xs) => (xs.length ? xs.reduce((x, y) => x + y, 0) / xs.length : null);
        return {
            first8: m.slice(0, 8).map((x) => +x.d.toFixed(3)),
            meanFirst250: mean(m.filter((x) => x.t < 250).map((x) => x.d)),
            meanLater: mean(m.filter((x) => x.t >= 1000 && x.t < 1500).map((x) => x.d)),
            status: await status(page),
            errors,
        };
    },

    // 127a (S2): the running hero paused, and 120 ms later given a colour across the wheel.
    // Per frame after the change: the step of the body's mean colour (OKLab) and the body's
    // motion; then where the colour rests, against the same colour on a playing hero.
    async pauseColor(ctx, label, s) {
        const { page, errors } = await open(ctx, label, "cfg=hero&rec=1&color=oklch(0.62 0.15 250)", s);
        await sleep(3000);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const wait = (ms) => new Promise((res) => setTimeout(res, ms));
            b.setPaused(true);
            await wait(120);
            const n0 = b.frames.length;
            const p0 = b.paints;
            const c2 = "oklch(0.72 0.17 40)";
            b.setColor(c2);
            b.setStops(b.heroStops(c2));
            await wait(1500);
            const fr = b.frames.slice(n0 - 1);
            const paintsAfterChange = b.paints - p0;
            b.setPaused(false);
            await wait(2500);
            const ref = b.frames.at(-1).m;
            const dist = (f, g) => (f.length && g.length ? Math.hypot(f[0] - g[0], f[1] - g[1], f[2] - g[2]) : 0);
            const motion = (f, g) => f.r.reduce((x, v, i) => x + Math.abs(v - g.r[i]), 0);
            const steps = fr.slice(1).map((f, i) => ({ c: dist(f.m, fr[i].m), d: motion(f, fr[i]), t: f.t - fr[0].t }));
            const chord = dist(fr[0].m, ref);
            const hue = (m) => (m.length ? ((Math.atan2(m[2], m[1]) * 180) / Math.PI + 360) % 360 : null);
            return {
                paintsAfterChange,
                chord,
                largestColourStep: steps.length ? Math.max(...steps.map((x) => x.c)) : 0,
                frames: steps.map((x) => [Math.round(x.t), +x.c.toFixed(4), +x.d.toFixed(2)]),
                hueStart: hue(fr[0].m),
                hueRest: hue(fr.at(-1).m),
                hueOnPlay: hue(ref),
                restToPlay: dist(fr.at(-1).m, ref),
            };
        });
        return { ...r, status: await status(page), errors };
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
            console.log(key, JSON.stringify(result.cells[key]).slice(0, 700));
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
