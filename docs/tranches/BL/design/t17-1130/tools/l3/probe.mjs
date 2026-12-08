// probe.mjs <chromium|webkit> <base url> <out.json> [cells]: a live substrate's config
// change, frame by frame. Per cell (surface, theme, motion): the stage is captured, a
// number in the config is changed, the stage is captured as fast as the engine allows
// for 700 ms, and again at 1.5 s. Each capture's share of the change is its mean
// distance from the capture before the change over the 1.5 s capture's. A cut reads 1
// at the first capture; a change that never arrives reads 0 throughout.
// One browser per run, a new context per cell, each closed in finally. L3_GPU=1 runs
// Chromium's headless shell on ANGLE Metal: on SwiftShader the Aurora's field does not
// draw 30 frames in a minute, so its change cannot be read there.
import { chromium, webkit } from "playwright";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const { PNG } = require(join(dirname(require.resolve("playwright-core")), "lib/utilsBundle.js"));
const [engine, base, outFile, cellsArg] = process.argv.slice(2);
const CHANGE = { blob: ["geometry.bodyRadius", 0.15], aurora: ["nuclei.0.x", 0.75], fourier: ["trailArc", 0.9] };
const cells = (cellsArg ?? "blob:light:motion,blob:dark:motion,blob:light:reduce,blob:dark:reduce,aurora:light:motion,aurora:dark:motion,aurora:light:reduce,aurora:dark:reduce,fourier:light:motion,fourier:dark:motion,fourier:light:reduce,fourier:dark:reduce")
    .split(",").map((s) => { const [surface, theme, motion] = s.split(":"); return { surface, theme, motion, id: s }; });
const CLIP = { x: 40, y: 40, width: 320, height: 320 };
const dist = (a, b) => { let s = 0; for (let i = 0; i < a.data.length; i += 4) s += Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]); return s / (a.data.length / 4); };
const out = { engine, cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch(engine !== "webkit" && process.env.L3_GPU ? { args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] } : {});
// A page whose frames stall can outlast Playwright's own timeouts: stop the run, keep the
// cells read so far.
const watchdog = setTimeout(async () => {
    out.stopped = `after ${process.env.L3_LIMIT_MS ?? 240000} ms`;
    writeFileSync(outFile, JSON.stringify(out, null, 1));
    console.log("stopped", out.stopped);
    try { await browser.close(); } finally { process.exit(3); }
}, Number(process.env.L3_LIMIT_MS ?? 240000));
try {
    out.version = browser.version();
    for (const cell of cells) {
        const context = await browser.newContext({ viewport: { width: 400, height: 400 }, deviceScaleFactor: 1, colorScheme: cell.theme, reducedMotion: cell.motion === "reduce" ? "reduce" : "no-preference" });
        try {
            const page = await context.newPage();
            const errors = [];
            page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
            await page.goto(`${base}/l3/index.html?surface=${cell.surface}&theme=${cell.theme}`, { waitUntil: "load" });
            const tLoad = Date.now();
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 30_000 });
            console.error(cell.id, "ready", Date.now() - tLoad, "ms");
            await page.waitForTimeout(2500);
            const shot = async () => PNG.sync.read(await page.screenshot({ clip: CLIP }));
            const tShot = Date.now();
            const before = await shot();
            console.error(cell.id, "one capture", Date.now() - tShot, "ms");
            const still = dist(before, await shot());
            const [path, value] = CHANGE[cell.surface];
            const t0 = await page.evaluate(([p, v]) => { window.__set(p, v); return performance.now(); }, [path, value]);
            const seq = [];
            for (;;) {
                const img = await shot();
                const t = await page.evaluate(() => performance.now());
                seq.push({ t, img });
                if (t - t0 > 700) break;
            }
            await page.waitForTimeout(800);
            const after = await shot();
            const total = dist(before, after);
            const shares = seq.map(({ t, img }) => ({ ms: Math.round(t - t0), share: total > 0 ? +(dist(before, img) / total).toFixed(3) : null }));
            const first = shares[0];
            const at95 = shares.find((s) => s.share !== null && s.share >= 0.95);
            let jump = 0;
            for (let i = 1; i < shares.length; i++) jump = Math.max(jump, (shares[i].share ?? 0) - (shares[i - 1].share ?? 0));
            out.cells[cell.id] = { change: `${path} -> ${value}`, stillNoise: +still.toFixed(3), totalChange: +total.toFixed(3), first, firstTo95Ms: at95?.ms ?? null, largestStep: +jump.toFixed(3), captures: shares.length, shares, errors };
            console.log(cell.id.padEnd(22), JSON.stringify({ total: +total.toFixed(2), still: +still.toFixed(3), first, to95: at95?.ms ?? null, step: +jump.toFixed(3), n: shares.length }));
        } catch (e) {
            out.cells[cell.id] = { error: String(e).slice(0, 300) };
            console.log(cell.id.padEnd(22), "error", String(e).slice(0, 200));
        } finally { await context.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
    }
} finally { clearTimeout(watchdog); await browser.close(); writeFileSync(outFile, JSON.stringify(out, null, 1)); }
