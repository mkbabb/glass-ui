// landing-cost.mjs <out.json> <name=dist-demo dir>...: the front page's own cost, build
// against build, in Chromium at 4x CPU. For each build and cell, two rounds alternating
// the builds: 3 s at rest at the top (main-thread busy ms a second, frames drawn) and
// twelve 100 px wheel steps (main-thread ms a step, frame pacing). With `gpu` as the
// first argument the headless shell runs on the GPU (ANGLE on Metal): the front page's
// live Blob is WebGL, and on the default lane its work lands on SwiftShader, on the CPU,
// which is not what a phone pays. Each cell records the WebGL renderer it ran on. One
// browser per run, a context per cell, both closed in a finally.
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");

const args = process.argv.slice(2);
const gpu = args[0] === "gpu";
if (gpu) args.shift();
const [out, ...builds] = args;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm" };
const HOST = "http://demo.local";
const CELLS = [
    { w: 390, h: 844, id: "390x844" },
    { w: 1440, h: 900, id: "1440x900" },
];
const rec = { at: new Date().toISOString(), gpu, builds, cells: {} };

async function measure(browser, root, cell) {
    const ctx = await browser.newContext({ viewport: { width: cell.w, height: cell.h }, deviceScaleFactor: 1, colorScheme: "light", hasTouch: cell.w < 600 });
    try {
        await ctx.route(HOST + "/**", (route) => {
            let p = resolve(root, "." + decodeURIComponent(new URL(route.request().url()).pathname));
            if (!existsSync(p) || statSync(p).isDirectory()) p = resolve(root, "index.html");
            route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
        });
        await ctx.addInitScript(() => localStorage.setItem("vueuse-color-scheme", "light"));
        const page = await ctx.newPage();
        await page.goto(HOST + "/", { waitUntil: "load" });
        await page.waitForTimeout(2500);
        const shape = await page.evaluate(() => {
            const gl = document.createElement("canvas").getContext("webgl");
            const ext = gl?.getExtension("WEBGL_debug_renderer_info");
            return {
                renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null,
                canvases: document.querySelectorAll("canvas").length,
                scenes: document.querySelectorAll(".depth").length,
            };
        });
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
        const trace = async (fn) => {
            const events = [];
            const onData = (e) => events.push(...e.value);
            cdp.on("Tracing.dataCollected", onData);
            const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
            await cdp.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline", transferMode: "ReportEvents" });
            await page.evaluate(() => { window.__fr = []; let last = performance.now(); const tick = (t) => { window.__fr.push(t - last); last = t; if (window.__fr.length < 5000) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
            const t0 = Date.now();
            const steps = await fn();
            const wallMs = Date.now() - t0;
            const fr = await page.evaluate(() => { const f = window.__fr.slice(2); window.__fr = [9e9]; return f; });
            await cdp.send("Tracing.end");
            await done;
            cdp.off("Tracing.dataCollected", onData);
            const main = events.find((e) => e.name === "thread_name" && e.args?.name === "CrRendererMain");
            const busy = events.filter((e) => e.name === "RunTask" && main && e.pid === main.pid && e.tid === main.tid && e.dur).reduce((a, e) => a + e.dur, 0) / 1000;
            const sorted = [...fr].sort((a, b) => a - b);
            const q = (p) => (sorted.length ? +sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))].toFixed(1) : null);
            return { wallMs, steps, mainBusyMs: +busy.toFixed(1), frames: fr.length, p50: q(0.5), p95: q(0.95), over33: fr.filter((x) => x > 33.4).length };
        };
        const rest = await trace(async () => { await page.waitForTimeout(3000); return 0; });
        const scroll = await trace(async () => {
            for (let k = 0; k < 12; k++) { await page.mouse.wheel(0, 100); await page.waitForTimeout(50); }
            await page.waitForTimeout(300);
            return 12;
        });
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
        await cdp.detach();
        return {
            ...shape,
            rest: { ...rest, mainBusyMsPerSecond: +((rest.mainBusyMs * 1000) / rest.wallMs).toFixed(1) },
            scroll: { ...scroll, mainMsPerStep: +(scroll.mainBusyMs / 12).toFixed(1) },
        };
    } finally {
        await ctx.close();
    }
}

const browser = await chromium.launch({
    headless: true,
    args: gpu ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : [],
});
try {
    rec.version = browser.version();
    for (const cell of CELLS) {
        for (const round of [0, 1]) {
            for (const spec of builds) {
                const [name, root] = spec.split("=");
                const k = `${cell.id}·${name}·${round}`;
                try {
                    rec.cells[k] = await measure(browser, root, cell);
                } catch (e) {
                    rec.cells[k] = { failed: String(e).slice(0, 300) };
                }
                console.log(k, JSON.stringify(rec.cells[k]));
                writeFileSync(out, JSON.stringify(rec, null, 1));
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rec, null, 1));
}
