// count.mjs — what the glass costs, as counts: backdrop surfaces, and render passes per frame.
//
//   npm run demo:dist:build && npm run perf:count
//
// Serves dist-demo and opens each route of budget.json at rest in headless Chromium on the
// GPU. A frame's render passes are `DirectRenderer::DrawRenderPass` events over
// `DirectRenderer::DrawFrame` events in the browser's own trace. A count does not move with
// machine load, so it can gate where a time cannot. Exits 1 when a route is over its budget,
// or when the trace holds no frames.
//
//   --plant   lay one full-bleed `.glass-floating` over each page first: the run must fail.
//   --write   print the readings as budget rows instead of judging them.
//
// `--use-angle=metal` and `--ignore-gpu-blocklist` are the GPU: without them headless
// Chromium rasterizes in software and draws other passes than a reader's browser does.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";

const ROOT = resolve(import.meta.dirname, "../..");
const DIST = join(ROOT, "dist-demo");
const plant = process.argv.includes("--plant");
const write = process.argv.includes("--write");
const { routes } = JSON.parse(readFileSync(new URL("./budget.json", import.meta.url), "utf8"));
const TYPES = {
    ".css": "text/css",
    ".html": "text/html",
    ".js": "text/javascript",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
};

if (!existsSync(join(DIST, "index.html"))) {
    console.error("no dist-demo: run `npm run demo:dist:build` first");
    process.exit(1);
}

const server = createServer((req, res) => {
    const asked = join(DIST, new URL(req.url, "http://x").pathname);
    const file = existsSync(asked) && statSync(asked).isFile() ? asked : join(DIST, "index.html");
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;

/** Every element or pseudo-element that filters its backdrop, and those on screen. */
function countSurfaces() {
    let surfaces = 0;
    let onScreen = 0;
    for (const el of document.querySelectorAll("*")) {
        for (const pseudo of [null, "::before", "::after"]) {
            const style = getComputedStyle(el, pseudo);
            if (style.backdropFilter === "none") continue;
            if (pseudo && style.content === "none") continue;
            surfaces++;
            const box = el.getBoundingClientRect();
            const inside = box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
            if (box.width && box.height && inside && style.visibility !== "hidden") onScreen++;
        }
    }
    return { surfaces, onScreen };
}

async function trace(context, page) {
    const cdp = await context.newCDPSession(page);
    const counts = {};
    cdp.on("Tracing.dataCollected", ({ value }) => {
        for (const { name } of value) counts[name] = (counts[name] ?? 0) + 1;
    });
    await cdp.send("Tracing.start", {
        traceConfig: { includedCategories: ["viz", "benchmark"] },
        transferMode: "ReportEvents",
    });
    // A page at rest draws no frame of its own, so an off-screen-sized pixel asks for one.
    await page.evaluate(
        () =>
            new Promise((done) => {
                const dot = document.createElement("div");
                dot.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;z-index:2147483647";
                document.body.append(dot);
                const start = performance.now();
                let i = 0;
                const step = (now) => {
                    dot.style.background = i++ % 2 ? "#000" : "#fff";
                    if (now - start < 2000) return requestAnimationFrame(step);
                    dot.remove();
                    done();
                };
                requestAnimationFrame(step);
            }),
    );
    const complete = new Promise((done) => cdp.once("Tracing.tracingComplete", done));
    await cdp.send("Tracing.end");
    await complete;
    const frames = counts["DirectRenderer::DrawFrame"] ?? 0;
    const passes = counts["DirectRenderer::DrawRenderPass"] ?? 0;
    // A pass is drawn or it isn't: the hundredths are the frame the trace cuts at each end.
    return { frames, perFrame: frames ? Math.round(passes / frames) : null };
}

const over = [];
const browser = await chromium.launch({
    args: ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist", "--use-angle=metal"],
});
try {
    for (const row of routes) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const page = await context.newPage();
            await page.goto(base + row.route, { waitUntil: "networkidle" });
            await page.waitForTimeout(2000);
            for (const step of row.steps ?? []) {
                if (step === "Escape") await page.keyboard.press(step);
                else await page.getByText(step, { exact: true }).last().click();
                await page.waitForTimeout(1000);
            }
            if (plant) {
                await page.evaluate(() => {
                    const pane = document.createElement("div");
                    pane.className = "glass-floating";
                    pane.style.cssText = "position:fixed;inset:0;z-index:2147483646";
                    document.body.append(pane);
                });
                await page.waitForTimeout(500);
            }
            const read = { ...(await page.evaluate(countSurfaces)), ...(await trace(context, page)) };
            const name = row.state ? `${row.route}, ${row.state}` : row.route;
            const pass = read.frames > 0 && read.perFrame <= row.perFrame && read.onScreen <= row.onScreen;
            if (!pass) over.push(name);
            console.log(
                write
                    ? JSON.stringify({ ...row, onScreen: read.onScreen, perFrame: read.perFrame })
                    : `${pass ? "ok  " : "OVER"} ${name}: ${read.perFrame} passes a frame (budget ${row.perFrame}), ${read.onScreen} blurred surfaces on screen (budget ${row.onScreen}), ${read.surfaces} in the page, ${read.frames} frames`,
            );
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
    server.closeAllConnections();
    server.close();
}
if (!write && over.length) {
    console.error(`over budget: ${over.join(", ")}`);
    process.exit(1);
}
