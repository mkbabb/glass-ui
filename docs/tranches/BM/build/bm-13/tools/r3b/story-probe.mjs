// story-probe.mjs <chromium|chromium-metal|webkit> <out-stem>
//
// The field's story before (trees/b4) and after (trees/c4), read as numbers. One browser for
// the run; both trees' built demos are served from this process on their own ports; a new
// context per cell; every context, the browser and both servers are closed in `finally`.
//
// Cells, for each theme (light, dark) and width (390, 1440), on each tree:
//   rest     prefers-reduced-motion: reduce, so the clock holds; the frame at t = 0, then
//            the head set by the field's own keys (Home, then ArrowUp: 1/8 of the period a
//            step) to t = 1/8 .. 7/8, each frame read.
//   drawing  the clock live; the field's reported parameter twice, 1 s apart, and a frame.
// Then every preset at 1440 light, at rest at t = 0 and t = 3/8.
// Each frame is the canvas box's screenshot: a SHA-1 of its pixels, its ink count (pixels
// more than 24/255 off the frame's corner colour), the ink's box and mean colour. Before
// and after frames of the same cell are compared pixel by pixel.
// The fit bundle (trees/fit-r3b/fit.iife.js) also runs in a blank page of the same browser.
//
// Lanes. `chromium` is Playwright's headless shell on SwiftShader: glass refuses a software
// WebGPU adapter, so the field shows its notice there. `chromium-metal` is the same headless
// shell with ANGLE on Metal and the GPU on, so the adapter is the machine's own and the field
// draws: the witness needs a hardware adapter because the field refuses any other.
// `webkit` is Playwright's WebKit, which has no navigator.gpu.

import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const { PNG } = require("pngjs");

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const ENGINE = process.argv[2];
const STEM = process.argv[3];
if (!["chromium", "chromium-metal", "webkit"].includes(ENGINE) || !STEM) {
    console.error("usage: story-probe.mjs <chromium|chromium-metal|webkit> <out-stem>");
    process.exit(2);
}

const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".ttf": "font/ttf",
    ".wasm": "application/wasm",
    ".ico": "image/x-icon",
};

function serve(root) {
    const server = createServer((req, res) => {
        const url = new URL(req.url, "http://localhost");
        let path = normalize(join(root, decodeURIComponent(url.pathname)));
        if (!path.startsWith(root)) {
            res.writeHead(403).end();
            return;
        }
        if (!existsSync(path) || statSync(path).isDirectory()) {
            if (url.pathname.startsWith("/assets/")) {
                res.writeHead(404).end();
                return;
            }
            path = join(root, "index.html");
        }
        res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
        res.end(readFileSync(path));
    });
    return new Promise((ok) => server.listen(0, "localhost", () => ok(server)));
}

function frameStats(buf) {
    const png = PNG.sync.read(buf);
    const { width: w, height: h, data } = png;
    const corner = [0, 0, 0];
    for (const [x, y] of [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]]) {
        const i = (y * w + x) * 4;
        for (let c = 0; c < 3; c++) corner[c] += data[i + c] / 4;
    }
    let ink = 0;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    const sum = [0, 0, 0];
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const d = Math.max(
                Math.abs(data[i] - corner[0]),
                Math.abs(data[i + 1] - corner[1]),
                Math.abs(data[i + 2] - corner[2]),
            );
            if (d > 24) {
                ink++;
                if (x < minX) minX = x;
                if (y < minY) minY = y;
                if (x > maxX) maxX = x;
                if (y > maxY) maxY = y;
                for (let c = 0; c < 3; c++) sum[c] += data[i + c];
            }
        }
    }
    return {
        size: `${w}x${h}`,
        sha1: createHash("sha1").update(data).digest("hex").slice(0, 12),
        ink,
        inkBox: ink ? [minX, minY, maxX, maxY] : null,
        inkMean: ink ? sum.map((s) => Math.round(s / ink)) : null,
        corner: corner.map(Math.round),
        _png: png,
    };
}

function pixelDiff(a, b) {
    if (!a._png || !b._png || a.size !== b.size) return { comparable: false };
    let differing = 0;
    let maxDelta = 0;
    const da = a._png.data;
    const db = b._png.data;
    for (let i = 0; i < da.length; i += 4) {
        const d = Math.max(Math.abs(da[i] - db[i]), Math.abs(da[i + 1] - db[i + 1]), Math.abs(da[i + 2] - db[i + 2]));
        if (d) {
            differing++;
            if (d > maxDelta) maxDelta = d;
        }
    }
    return { comparable: true, differing, maxDelta };
}

const strip = (o) => {
    if (!o || typeof o !== "object") return o;
    const { _png, ...rest } = o;
    return rest;
};

const settle = (page) =>
    page.evaluate(
        () =>
            new Promise((r) => {
                let done = false;
                const fin = () => {
                    if (!done) {
                        done = true;
                        r(null);
                    }
                };
                requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(fin)));
                setTimeout(fin, 400);
            }),
    );

async function readField(page) {
    return page.evaluate(async () => {
        const host = document.querySelector(".fourier-field");
        let adapter = null;
        if (navigator.gpu) {
            try {
                const a = await navigator.gpu.requestAdapter();
                adapter = a ? (a.info ? `${a.info.vendor || "?"} ${a.info.architecture || ""} ${a.info.description || ""}`.trim() : "adapter") : "none";
            } catch (e) {
                adapter = `error ${e}`;
            }
        }
        return {
            gpu: !!navigator.gpu,
            adapter,
            notice: !!document.querySelector(".fourier-notice"),
            valuetext: host?.getAttribute("aria-valuetext") ?? null,
            valuenow: host?.getAttribute("aria-valuenow") ?? null,
            dark: document.documentElement.classList.contains("dark"),
        };
    });
}

async function shoot(page) {
    const canvas = page.locator("canvas.fourier-field-canvas").first();
    return frameStats(await canvas.screenshot({ animations: "allow", timeout: 15_000 }));
}

async function openStory(browser, base, { theme, width, reduce, motion }) {
    const height = width === 390 ? 844 : 900;
    const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        colorScheme: theme,
        reducedMotion: reduce ? "reduce" : "no-preference",
    });
    const page = await context.newPage();
    const logs = [];
    page.on("console", (m) => {
        const t = m.text();
        if (/capture\] ready|error|Fourier|WebGPU/i.test(t)) logs.push(`${m.type()}: ${t.slice(0, 240)}`);
    });
    page.on("pageerror", (e) => logs.push(`pageerror: ${String(e).slice(0, 240)}`));
    const q = new URLSearchParams({ capture: "/substrates/fourier-field", mode: theme });
    if (motion) q.set("motion", "1");
    await page.goto(`${base}/?${q}`, { waitUntil: "load", timeout: 30_000 });
    await page.waitForSelector("html[data-capture-ready]", { timeout: 30_000 });
    await settle(page);
    return { context, page, logs };
}

async function headSteps(page) {
    const frames = [];
    const host = page.locator(".fourier-field[role=slider]").first();
    frames.push({ t: "0", ...(await shoot(page)) });
    await host.focus();
    await page.keyboard.press("Home");
    for (let k = 1; k <= 7; k++) {
        await page.keyboard.press("ArrowUp");
        await settle(page);
        frames.push({ t: `${k}/8`, valuenow: await host.getAttribute("aria-valuenow"), ...(await shoot(page)) });
    }
    return frames;
}

async function main() {
    const servers = {};
    let browser;
    const out = { engine: ENGINE, started: new Date().toISOString(), cells: [], presets: [], fit: null, compare: [] };
    try {
        servers.b = await serve(`${L}/trees/b4/dist-demo`);
        servers.c = await serve(`${L}/trees/c4/dist-demo`);
        const base = (t) => `http://localhost:${servers[t].address().port}`;
        browser =
            ENGINE === "webkit"
                ? await webkit.launch()
                : await chromium.launch({
                      args:
                          ENGINE === "chromium-metal"
                              ? ["--enable-unsafe-webgpu", "--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"]
                              : ["--enable-unsafe-webgpu", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
                  });
        out.browserVersion = browser.version();

        // The fit, in this engine.
        {
            const context = await browser.newContext();
            try {
                const page = await context.newPage();
                await page.goto("about:blank");
                await page.addScriptTag({ content: readFileSync(`${L}/trees/fit-r3b/fit.iife.js`, "utf8") });
                const fit = await page.evaluate(() => globalThis.fit.run());
                out.fit = {
                    pass: fit.pass,
                    sharedIndexPass: fit.sharedIndexPass,
                    sharedIndex: fit.sharedIndex.map((r) => ({ name: r.name, round2Pass: r.round2Pass, round2MaxScalarDiff: r.round2MaxScalarDiff, round1Pass: r.round1Pass, round1MaxRelScalarDiff: r.round1MaxRelScalarDiff })),
                    round1IdenticalOnEveryGlassInput: fit.round1.every((r) => r.identicalBits),
                    sparse: fit.sparse,
                    order: { truncation: fit.order.truncation, frequencyChainVsGlassEveryK: fit.order.frequencyChainVsGlassEveryK, amplitudeVsGlassByK: fit.order.amplitudeVsGlassByK, untruncatedPass: fit.order.untruncatedPass, untruncated: fit.order.untruncated, harmonics: fit.order.harmonics },
                    rows: fit.rows.map((r) => ({ name: r.name, pass: r.pass, maxDrawnDiff: r.maxDrawnDiff, setEqual: r.setEqual, terms: r.terms, maxTermDiff: r.maxTermDiff, maxValueDiffByIndex: r.maxValueDiffByIndex, maxScalarDiff: r.maxScalarDiff, identicalBits: r.identicalBits, order: r.sameIndices ? undefined : `${r.indices} -> ${r.indicesCure}` })),
                };
            } finally {
                await context.close();
            }
        }

        const kept = {};
        for (const theme of ["light", "dark"]) {
            for (const width of [390, 1440]) {
                for (const tree of ["b", "c"]) {
                    // rest
                    {
                        const { context, page, logs } = await openStory(browser, base(tree), { theme, width, reduce: true, motion: false });
                        try {
                            const field = await readField(page);
                            const frames = await headSteps(page);
                            kept[`rest|${theme}|${width}|${tree}`] = frames;
                            out.cells.push({ cell: "rest", theme, width, tree, field, frames: frames.map(strip), logs });
                        } finally {
                            await context.close();
                        }
                    }
                    // drawing
                    {
                        const { context, page, logs } = await openStory(browser, base(tree), { theme, width, reduce: false, motion: true });
                        try {
                            const host = page.locator(".fourier-field").first();
                            const a = Number(await host.getAttribute("aria-valuenow"));
                            const f1 = await shoot(page);
                            await page.waitForTimeout(1000);
                            const b = Number(await host.getAttribute("aria-valuenow"));
                            const f2 = await shoot(page);
                            const field = await readField(page);
                            out.cells.push({
                                cell: "drawing",
                                theme,
                                width,
                                tree,
                                field,
                                valuenow: [a, b],
                                advanced: (b - a + 1) % 1,
                                frames: [strip(f1), strip(f2)],
                                logs,
                            });
                        } finally {
                            await context.close();
                        }
                    }
                }
                const rb = kept[`rest|${theme}|${width}|b`];
                const rc = kept[`rest|${theme}|${width}|c`];
                out.compare.push({
                    cell: `rest ${theme} ${width}`,
                    frames: rb.map((f, i) => ({ t: f.t, sameSha: f.sha1 === rc[i].sha1, ...pixelDiff(f, rc[i]) })),
                });
            }
        }

        // Every preset at 1440 light, at rest.
        const presetFrames = {};
        for (const tree of ["b", "c"]) {
            const { context, page, logs } = await openStory(browser, base(tree), { theme: "light", width: 1440, reduce: true, motion: false });
            try {
                const labels = await page.locator("button[data-preset-tile]").allInnerTexts();
                for (const label of labels.map((s) => s.trim())) {
                    await page.locator("button[data-preset-tile]").filter({ hasText: new RegExp(`^\\s*${label}\\s*$`) }).first().click();
                    await page.waitForTimeout(250);
                    await settle(page);
                    const host = page.locator(".fourier-field[role=slider]").first();
                    await host.focus();
                    await page.keyboard.press("Home");
                    await settle(page);
                    const f0 = await shoot(page);
                    const text0 = await host.getAttribute("aria-valuetext");
                    for (let k = 0; k < 3; k++) await page.keyboard.press("ArrowUp");
                    await settle(page);
                    const f3 = await shoot(page);
                    presetFrames[`${tree}|${label}`] = [f0, f3];
                    out.presets.push({ tree, preset: label, valuetext: text0, frames: [strip(f0), strip(f3)] });
                }
                out.presetLogs = (out.presetLogs ?? []).concat(logs.map((l) => `${tree}: ${l}`));
            } finally {
                await context.close();
            }
        }
        const labels = [...new Set(out.presets.map((p) => p.preset))];
        out.presetCompare = labels.map((label) => {
            const pb = presetFrames[`b|${label}`];
            const pc = presetFrames[`c|${label}`];
            if (!pb || !pc) return { preset: label, comparable: false };
            return {
                preset: label,
                t0: { sameSha: pb[0].sha1 === pc[0].sha1, ...pixelDiff(pb[0], pc[0]) },
                t3of8: { sameSha: pb[1].sha1 === pc[1].sha1, ...pixelDiff(pb[1], pc[1]) },
            };
        });
    } finally {
        if (browser) await browser.close();
        for (const s of Object.values(servers)) await new Promise((r) => s.close(r));
    }
    out.finished = new Date().toISOString();
    writeFileSync(`${L}/readings/r3b/${STEM}.json`, JSON.stringify(out, null, 2) + "\n");

    // A short summary on stdout.
    console.log(ENGINE, out.browserVersion, "shared index RED round 1, GREEN round 2:", out.fit?.sharedIndexPass, "round 1 = round 2 on glass inputs:", out.fit?.round1IdenticalOnEveryGlassInput, JSON.stringify(out.fit?.sparse));
    console.log(ENGINE, out.browserVersion, "fit pass:", out.fit?.pass, out.fit?.rows.filter((r) => !r.pass).map((r) => `${r.name} (set-equal ${r.setEqual})`).join("; "));
    console.log(ENGINE, "order: walk is the full sum", out.fit?.order.untruncatedPass, "frequency chain = glass array sum, every k:", out.fit?.order.frequencyChainVsGlassEveryK, "N/2 = floor(N/2) and glass order:", out.fit?.order.harmonics.every((h) => h.halfEqualsFloor && h.sameOrder), "3-term reads at t = 0.37:", JSON.stringify([out.fit?.order.truncation.glassPartialSumAt, out.fit?.order.truncation.packageEvaluateAt, out.fit?.order.truncation.packageChainFrequencyTip]));
    console.log(ENGINE, "drawn partial sums, worst over N:", out.fit?.rows.map((r) => `${r.name}=${r.maxDrawnDiff}`).join(" "));
    for (const c of out.cells) {
        const f = c.frames[0];
        console.log(c.cell, c.theme, c.width, c.tree, `gpu=${c.field.gpu} adapter=${c.field.adapter} notice=${c.field.notice}`, c.field.valuetext, `ink=${f.ink}`, c.advanced !== undefined ? `advanced=${c.advanced.toFixed(3)}` : "", c.logs.length ? `logs=${c.logs.length}` : "");
    }
    for (const c of out.compare) console.log("compare", c.cell, c.frames.map((f) => (f.sameSha ? "=" : `${f.t}:${f.differing}px/${f.maxDelta}`)).join(" "));
    for (const p of out.presetCompare) console.log("preset", p.preset, p.t0?.sameSha ? "t0 =" : `t0 ${p.t0?.differing}px/${p.t0?.maxDelta}`, p.t3of8?.sameSha ? "t3/8 =" : `t3/8 ${p.t3of8?.differing}px/${p.t3of8?.maxDelta}`);
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
