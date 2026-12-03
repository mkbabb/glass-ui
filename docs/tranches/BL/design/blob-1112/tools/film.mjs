// film.mjs: films the Blob at rest and writes every drawn frame's readings.
//
//   node film.mjs <port> <chromium-gpu|chromium|webkit> <out.json> <label> <cfg,cfg...> [seconds] [extra query]
//
// <port> serves every build under /<label>/ (serve.mjs). One browser per run, a new
// context per cell, each context and the browser closed in finally. 1440 x 900 at DPR 2,
// light, no pointer over the page.
//
// chromium-gpu launches full Chrome for Testing (channel "chromium") with ANGLE on Metal:
// the frame timings in this film need the GPU lane, because the default headless shell
// paints on SwiftShader and its frame intervals are a software rasteriser's. The renderer
// string is recorded in every cell.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [port, engine, out, label, cfgArg, secArg, extra] = process.argv.slice(2);
if (!port || !engine || !out || !label || !cfgArg) {
    console.error("usage: node film.mjs <port> <engine> <out.json> <label> <cfgs> [seconds] [extra]");
    process.exit(2);
}
const SECONDS = Number(secArg ?? "20");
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

const result = { engine, label, seconds: SECONDS, at: new Date().toISOString(), cells: {} };
const browser = await launch();
try {
    result.browserVersion = browser.version();
    for (const cfg of cfgArg.split(",")) {
        const ctx = await browser.newContext({
            viewport: { width: 1440, height: 900 },
            deviceScaleFactor: 2,
            colorScheme: "light",
            reducedMotion: "no-preference",
        });
        try {
            const page = await ctx.newPage();
            const errors = [];
            page.on("pageerror", (e) => errors.push(String(e)));
            page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
            await page.mouse.move(5, 5);
            await page.goto(`http://127.0.0.1:${port}/${label}/?bl=1&cfg=${cfg}&rec=1${extra ? "&" + extra : ""}`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__blReady === true, null, { timeout: 20000 });
            await sleep(SECONDS * 1000);
            const data = await page.evaluate(() => {
                const b = window.__bl;
                return {
                    renderer: b.renderer,
                    status: b.status,
                    paints: b.paints,
                    mountAt: b.mountAt,
                    raf: b.raf,
                    frames: b.frames,
                    gpu: "gpu" in navigator,
                };
            });
            result.cells[cfg] = { ...data, errors };
            console.log(`${engine} ${label} ${cfg}: ${data.frames.length} frames, ${data.raf.length} rAF, renderer ${data.renderer}, status ${JSON.stringify(data.status.at(-1))}`);
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result));
