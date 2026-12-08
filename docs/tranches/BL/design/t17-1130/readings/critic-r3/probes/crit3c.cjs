// crit3c: the Blob cell of the round-3 critic's second probe (crit3b.cjs's harness), on the built library (base and cure):
//  drift   — a pinned Constellation with an inline `pinnedDrift` literal, its parent
//            re-rendered by an opacity change (the demo stage's own pattern): does the
//            pinned node's leg run on, as on the base, or stop?
//  pointer — the cure only: the pointer over a running field, pause(), then a tiny link
//            change (132 -> 134): how much of the canvas's ink the first held frame drops,
//            against the same change with the pointer off.
//  aurora  — a change, then pause() 60 ms later: does the settle beacon set while paused?
// node crit3b.cjs <chromium|webkit> <out.json> <cells: drift,pointer,aurora> <name=dist dir>...
// One browser per run; a new context per cell, closed in a finally; the browser closed in a finally.
const { readFileSync, existsSync, writeFileSync } = require("node:fs");
const { resolve, extname } = require("node:path");
const pw = require("playwright");
const [engine, out, cellsArg, ...builds] = process.argv.slice(2);
const CELLS = cellsArg.split(",");
const VUE = "/Users/mkbabb/Programming/glass-ui/node_modules/vue/dist/vue.esm-browser.prod.js";
const NM = "/Users/mkbabb/Programming/glass-ui/node_modules";
const HOST = "http://crit3b.probe";
const IMPORTS = { vue: "/vue.js", "@mkbabb/keyframes.js": "/nm/@mkbabb/keyframes.js/dist/keyframes.js", "@mkbabb/keyframes.js/engine": "/nm/@mkbabb/keyframes.js/dist/engine/index.js" };
for (const s of ["color", "value", "css", "easing", "math", "transform", "quantize"]) IMPORTS[`@mkbabb/value.js/${s}`] = `/nm/@mkbabb/value.js/dist/subpaths/${s}.js`;
const PAGE = (surface) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/dist/${surface}.css">
<script type="importmap">${JSON.stringify({ imports: IMPORTS })}</script>
<style>html,body{margin:0;background:Canvas;color:CanvasText} #c{width:480px;height:320px;position:relative}</style>
</head><body><div id="app"></div>
<script type="module">
import { createApp, h, ref, reactive } from "vue";
const surface = ${JSON.stringify(surface)};
const c = ref(null); window.__c = c;
if (surface === "blob") {
  const m = await import("/dist/blob.js");
  window.__cfg = reactive(JSON.parse(JSON.stringify(m.BLOB_CONFIG_DEFAULTS)));
  createApp({ setup: () => () => h("div", { id: "c" }, [h(m.Blob, { color: "oklch(0.62 0.14 250)", config: window.__cfg, ref: c })]) }).mount("#app");
} else if (surface === "aurora") {
  const m = await import("/dist/aurora.js");
  window.__cfg = reactive(JSON.parse(JSON.stringify(m.DEFAULT_AURORA_CONFIG)));
  createApp({ setup: () => () => h("div", { id: "c" }, [h(m.Aurora, { config: window.__cfg, renderMode: "webgl", runtimeOptions: { forceWebGLUnderSoftwareRaster: true }, ref: c })]) }).mount("#app");
} else {
  const m = await import("/dist/constellation.js");
  const q = new URLSearchParams(location.search);
  window.__s = reactive({ ceiling: 1, link: 132 });
  const pinned = surface === "drift";
  // The parent's render reads the ceiling, so a new ceiling re-renders it and hands the
  // field fresh behaviour literals, as the demo's stage does.
  createApp({ setup: () => () => h("div", { id: "c" }, [h(m.Constellation, {
    seed: pinned ? "glass-ui" : "probe", count: pinned ? 24 : 32,
    pointerReactive: q.has("pointer"), link: window.__s.link, opacityCeiling: window.__s.ceiling,
    ...(pinned ? { pinned: true, pinnedDrift: { wanderFrac: 0.16, durMs: 2400, minIdle: 1200, jitter: 800 }, wander: { minIdle: 1400, jitter: 600 } } : {}),
    ref: c })]) }).mount("#app");
}
window.__ready = true;
</script></body></html>`;

const INK = (ms) => new Promise((done) => {
    const cv = document.querySelector("#c canvas");
    const g = document.createElement("canvas");
    g.width = cv.width; g.height = cv.height;
    const gx = g.getContext("2d", { willReadFrequently: true });
    const read = [];
    const t0 = performance.now();
    const step = () => {
        gx.clearRect(0, 0, g.width, g.height);
        gx.drawImage(cv, 0, 0);
        const d = gx.getImageData(0, 0, g.width, g.height).data;
        let ink = 0;
        for (let i = 3; i < d.length; i += 4) ink += d[i];
        read.push({ t: Math.round(performance.now() - t0), ink });
        if (performance.now() - t0 < ms) requestAnimationFrame(step); else done(read);
    };
    requestAnimationFrame(step);
});
const PIN = (ms) => new Promise((done) => {
    const read = [];
    const t0 = performance.now();
    const step = () => {
        const f = window.__c.value.field;
        const n = f.nodes[f.pinnedIndex];
        read.push({ t: Math.round(performance.now() - t0), x: n.x, y: n.y, leg: f.pinnedDrift?.legStart ?? null, ax: f.pinnedDrift?.anchorX, ay: f.pinnedDrift?.anchorY });
        if (performance.now() - t0 < ms) requestAnimationFrame(step); else done(read);
    };
    requestAnimationFrame(step);
});
const SETTLE = (ms) => new Promise((done) => {
    const read = [];
    const t0 = performance.now();
    const step = () => {
        const s = window.__c.value?.isSettled;
        read.push({ t: Math.round(performance.now() - t0), settled: !!(s && (s.value ?? s)) });
        if (performance.now() - t0 < ms) requestAnimationFrame(step); else done(read);
    };
    requestAnimationFrame(step);
});

async function open(browser, dist, surface, dark, reduced, query = "") {
    const ctx = await browser.newContext({ viewport: { width: 640, height: 480 }, deviceScaleFactor: 1, colorScheme: dark ? "dark" : "light", reducedMotion: reduced ? "reduce" : "no-preference" });
    const errors = [];
    await ctx.route(HOST + "/**", (route) => {
        const p = new URL(route.request().url()).pathname;
        if (p === "/") return route.fulfill({ status: 200, body: PAGE(surface), headers: { "content-type": "text/html" } });
        if (p === "/vue.js") return route.fulfill({ status: 200, body: readFileSync(VUE), headers: { "content-type": "text/javascript" } });
        if (p.startsWith("/nm/")) { const f = resolve(NM, "." + p.slice(3)); return existsSync(f) ? route.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": "text/javascript" } }) : route.fulfill({ status: 404 }); }
        const f = resolve(dist, "." + p.replace(/^\/dist/, ""));
        if (!existsSync(f)) return route.fulfill({ status: 404 });
        if (extname(f) === ".css" && route.request().resourceType() === "script") return route.fulfill({ status: 200, body: "", headers: { "content-type": "text/javascript" } });
        route.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": extname(f) === ".css" ? "text/css" : extname(f) === ".wasm" ? "application/wasm" : "text/javascript" } });
    });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    page.on("console", (m) => m.type() === "error" && errors.push("console: " + m.text().slice(0, 200)));
    if (dark) await page.addInitScript(() => document.addEventListener("DOMContentLoaded", () => document.documentElement.classList.add("dark")));
    await page.goto(HOST + "/" + query);
    const ok = await page.waitForFunction(() => window.__ready && document.querySelector("#c canvas")?.width > 0, null, { timeout: 20000 }).then(() => true, () => false);
    return { ctx, page, errors, ok };
}


const CLIP = { x: 0, y: 0, width: 480, height: 320 };
const { PNG } = require(resolve(require.resolve("playwright-core"), "../lib/utilsBundle.js"));
// A change of the body's radius, then pause() 40 ms later: does the held picture land on the
// new radius while paused (the base's stays on the old one until resume under Reduce Motion)?
async function blobCell(browser, dist, dark, reduced) {
    const { ctx, page, errors, ok } = await open(browser, dist, "blob", dark, reduced);
    const res = { errors, ok };
    try {
        if (!ok) return res;
        await page.waitForTimeout(2500);
        const shot = async () => PNG.sync.read(await page.screenshot({ clip: CLIP }));
        const area = (img) => { const g = [img.data[0], img.data[1], img.data[2]]; let n = 0; for (let i = 0; i < img.data.length; i += 4) if (Math.abs(img.data[i] - g[0]) + Math.abs(img.data[i + 1] - g[1]) + Math.abs(img.data[i + 2] - g[2]) > 24) n++; return n; };
        res.areaBefore = area(await shot());
        await page.evaluate(() => { window.__cfg.geometry.bodyRadius = 0.12; });
        await page.waitForTimeout(40);
        await page.evaluate(() => window.__c.value.pause());
        await page.waitForTimeout(1500);
        res.heldArea = [area(await shot())];
        await page.waitForTimeout(800);
        res.heldArea.push(area(await shot()));
        await page.evaluate(() => window.__c.value.resume());
        await page.waitForTimeout(2500);
        res.areaAfterResume = area(await shot());
    } finally {
        await ctx.close();
    }
    return res;
}

(async () => {
    const browser = await pw[engine].launch();
    const rec = { engine, version: browser.version(), at: new Date().toISOString(), builds: {} };
    try {
        for (const b of builds) {
            const [name, dist] = b.split("=");
            rec.builds[name] = {};
            for (const dark of [false, true]) for (const reduced of [false, true]) {
                const key = `${dark ? "dark" : "light"}${reduced ? "-reduced" : ""}`;
                try { rec.builds[name][key] = await blobCell(browser, dist, dark, reduced); } catch (e) { rec.builds[name][key] = { error: String(e).slice(0, 300) }; }
                console.log(engine, name, key, JSON.stringify(rec.builds[name][key]).slice(0, 400));
                writeFileSync(out, JSON.stringify(rec, null, 1));
            }
        }
    } finally {
        await browser.close();
        writeFileSync(out, JSON.stringify(rec, null, 1));
    }
})().catch((e) => { console.error(e); process.exit(1); });
