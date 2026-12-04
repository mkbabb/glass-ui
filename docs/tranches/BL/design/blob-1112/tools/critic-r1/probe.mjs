// critic-r1-probe.mjs: the round 1 critic's cells, on the lane's page (tools/app/Page.vue)
// as tools/build.sh builds it. One browser per run, a new context per cell and build, each
// context and the browser closed in finally. 1440 x 900 at DPR 2.
//
//   node critic-r1-probe.mjs <port> <chromium|webkit> <out.json> <labels> <cells> [reduce] [dark]
//
// chromium is the default headless shell (SwiftShader), the tier on which color parks its
// hero. Run through tools/run.sh under the guard (WebKit with --exclusive webkit).
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, labelArg, cellArg, rmArg, darkArg] = process.argv.slice(2);
const reduce = rmArg === "reduce";
const dark = darkArg === "dark";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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

const cells = {
    // color's software tier parks the running hero once its first frames land. Paints and
    // long tasks after the pause.
    async swpark(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=hero&gl=1");
        await sleep(2000);
        const r = await page.evaluate(async () => {
            const b = window.__bl;
            const long = [];
            const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => long.push(e.duration)));
            try { po.observe({ type: "longtask", buffered: false }); } catch { /* no longtask */ }
            const t = performance.now();
            const p0 = b.paints;
            const stamps = [];
            const c = b.canvas;
            const onP = () => stamps.push(Math.round(performance.now() - t));
            c.addEventListener("glass-field-paint", onP);
            b.setPaused(true);
            await new Promise((res) => setTimeout(res, 1500));
            c.removeEventListener("glass-field-paint", onP);
            po.disconnect();
            return {
                paintsAfterPause: b.paints - p0,
                lastPaintMs: stamps.at(-1) ?? null,
                longTasks: long.length,
                longTaskMs: Math.round(long.reduce((s, d) => s + d, 0)),
                blockingMs: Math.round(long.reduce((s, d) => s + Math.max(0, d - 50), 0)),
            };
        });
        return { ...r, status: await status(page), errors };
    },
    // A fresh config object (body 0.36, two satellites) on a paused hero, and on glass's
    // defaults once the loop has parked at rest. Paints in the next 1.5 s and the area
    // the last drawn frame covers.
    async parkedConfig(ctx, label) {
        const res = {};
        for (const mode of ["paused", "resting"]) {
            const { page, errors } = await open(ctx, label, mode === "paused" ? "cfg=hero&gl=1&rec=1" : "cfg=defaults&gl=1&rec=1");
            if (mode === "paused") {
                await sleep(2000);
                await page.evaluate(() => window.__bl.setPaused(true));
                await sleep(800);
            } else {
                // wait for 600 ms with no paint (the loop parked at rest), up to 20 s
                await page.evaluate(async () => {
                    const b = window.__bl;
                    const t0 = performance.now();
                    let last = b.paints;
                    let since = performance.now();
                    while (performance.now() - t0 < 20000) {
                        await new Promise((r) => setTimeout(r, 50));
                        if (b.paints !== last) { last = b.paints; since = performance.now(); }
                        else if (performance.now() - since > 600) return;
                    }
                });
            }
            const r = await page.evaluate(async () => {
                const b = window.__bl;
                const p0 = b.paints;
                const a0 = b.frames.at(-1)?.a ?? null;
                b.setConfig({ bodyRadius: 0.36, satelliteCount: 2 });
                await new Promise((res) => setTimeout(res, 1500));
                return { paintsAfter: b.paints - p0, areaBefore: a0, areaAfter: b.frames.at(-1)?.a ?? null };
            });
            res[mode] = { ...r, status: await status(page), errors };
            await page.close();
        }
        return res;
    },
    // The first drawn frame's opacity with the reveal armed (glass's defaults), and a new
    // colour on a running hero: frames until the colour lands.
    async reveal(ctx, label) {
        const { page, errors } = await open(ctx, label, "cfg=defaults");
        await sleep(1500);
        const r = await page.evaluate(() => ({
            firstPaint: window.__bl.firstPaint,
            after1500: {
                opacity: getComputedStyle(window.__bl.canvas).opacity,
                held: window.__bl.canvas.hasAttribute("data-substrate-reveal-held"),
                reveal: window.__bl.canvas.hasAttribute("data-substrate-reveal"),
            },
        }));
        return { ...r, status: await status(page), errors };
    },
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
            const steps = fr.slice(1).map((f, i) => Math.round(d(f, fr[i]) * 1e4) / 1e4);
            // The body's mean chroma (OKLab a, b of the covered pixels) on each frame.
            const chroma = fr.map((f) => (f.m.length ? Math.round(Math.hypot(f.m[1], f.m[2]) * 1e4) / 1e4 : null)).filter((c) => c !== null);
            return {
                paintsAfter: b.paints - p0,
                travel: fr.length > 1 ? Math.round(d(fr.at(-1), fr[0]) * 1e4) / 1e4 : 0,
                steps: steps.slice(0, 12),
                chromaBefore: chroma[0] ?? null,
                chromaAfter: chroma.at(-1) ?? null,
                chromaMin: chroma.length ? Math.min(...chroma) : null,
                chromaSeries: chroma.slice(0, 40),
            };
        });
        return { ...r, status: await status(page), errors };
    },
};

const browser = engine === "webkit" ? await webkit.launch() : await chromium.launch();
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
            console.log(cell, label, JSON.stringify(result.cells[`${cell}:${label}`]).slice(0, 400));
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
