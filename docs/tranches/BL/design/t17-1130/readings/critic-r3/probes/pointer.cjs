// The round-3 critic's pointer probe (see pointerCell). Shares pause.cjs's page and helpers.
// The round-3 critic's probe: a pause that lands while a change eases in, on Aurora and the
// Blob (the eased-pause path, which Constellation's wall-clock loop never takes), and four
// Constellation edges: a link changed while paused (the nodes must hold), a resume during a
// fade, a frozen field taking a new count, and two seeds 60 ms apart.
// node pause.cjs <chromium|webkit> <out.json> <name=dist dir>...
// One browser per run; a new context per cell, closed in a finally; the browser closed in a finally.
const { readFileSync, existsSync, writeFileSync } = require("node:fs");
const { resolve, extname } = require("node:path");
const pw = require("playwright");
const [engine, out, ...builds] = process.argv.slice(2);
const VUE = "/Users/mkbabb/Programming/glass-ui/node_modules/vue/dist/vue.esm-browser.prod.js";
const HOST = "http://crit3.probe";
const PAGE = (surface) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/dist/${surface}.css">
<script type="importmap">{"imports": {"vue": "/vue.js", "@mkbabb/keyframes.js": "/nm/@mkbabb/keyframes.js/dist/keyframes.js", "@mkbabb/keyframes.js/engine": "/nm/@mkbabb/keyframes.js/dist/engine/index.js", "@mkbabb/value.js/color": "/nm/@mkbabb/value.js/dist/subpaths/color.js", "@mkbabb/value.js/value": "/nm/@mkbabb/value.js/dist/subpaths/value.js", "@mkbabb/value.js/css": "/nm/@mkbabb/value.js/dist/subpaths/css.js", "@mkbabb/value.js/easing": "/nm/@mkbabb/value.js/dist/subpaths/easing.js", "@mkbabb/value.js/math": "/nm/@mkbabb/value.js/dist/subpaths/math.js", "@mkbabb/value.js/transform": "/nm/@mkbabb/value.js/dist/subpaths/transform.js", "@mkbabb/value.js/quantize": "/nm/@mkbabb/value.js/dist/subpaths/quantize.js"}}</script>
<style>html,body{margin:0;background:Canvas;color:CanvasText} #c{width:480px;height:320px;position:relative}</style>
</head><body><div id="app"></div>
<script type="module">
import { createApp, h, ref, reactive } from "vue";
const surface = ${JSON.stringify(surface)};
const c = ref(null); window.__c = c;
const copy = (v) => JSON.parse(JSON.stringify(v));
if (surface === "aurora") {
  const m = await import("/dist/aurora.js");
  window.__cfg = reactive(copy(m.DEFAULT_AURORA_CONFIG));
  createApp({ setup: () => () => h("div", { id: "c" }, [h(m.Aurora, { config: window.__cfg, renderMode: "webgl", runtimeOptions: { forceWebGLUnderSoftwareRaster: true }, ref: c })]) }).mount("#app");
} else if (surface === "blob") {
  const m = await import("/dist/blob.js");
  window.__cfg = reactive(copy(m.BLOB_CONFIG_DEFAULTS));
  createApp({ setup: () => () => h("div", { id: "c" }, [h(m.Blob, { color: "oklch(0.62 0.14 250)", config: window.__cfg, ref: c })]) }).mount("#app");
} else {
  const m = await import("/dist/constellation.js");
  window.__props = reactive({ seed: "probe", count: 32, pointerReactive: true, link: 132, freeze: new URLSearchParams(location.search).has("freeze") ? true : undefined });
  createApp({ setup: () => () => h("div", { id: "c" }, [h(m.Constellation, { ...window.__props, ref: c })]) }).mount("#app");
}
window.__ready = true;
</script></body></html>`;

// Reads a 2D canvas each animation frame for ms: its ink and peak, and (Constellation) the nodes.
const SAMPLE = (ms, nodes) => new Promise((done) => {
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
        let ink = 0, peak = 0;
        for (let i = 3; i < d.length; i += 4) { ink += d[i]; if (d[i] > peak) peak = d[i]; }
        const r = { t: Math.round(performance.now() - t0), ink, peak };
        if (nodes) r.nodes = window.__c.value.field.nodes.map((n) => [+n.x.toFixed(2), +n.y.toFixed(2)]);
        read.push(r);
        if (performance.now() - t0 < ms) requestAnimationFrame(step); else done(read);
    };
    requestAnimationFrame(step);
});
// The Aurora's settle beacon, polled each animation frame for ms.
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
        if (p.startsWith("/nm/")) { const f = resolve("/Users/mkbabb/Programming/glass-ui/node_modules", "." + p.slice(3)); return existsSync(f) ? route.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": "text/javascript" } }) : route.fulfill({ status: 404 }); }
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
const dist2 = (a, b) => { let s = 0; for (let i = 0; i < a.data.length; i += 4) s += Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]); return +(s / (a.data.length / 4)).toFixed(3); };


// A paused field with the pointer over it, and a change too small to see (the ceiling 1 -> 0.99):
// the first held frame should differ from the last running one by about 1% of the ink.
async function pointerCell(browser, dist, dark, reduced) {
    const S = `(${SAMPLE})`;
    const { ctx, page, errors, ok } = await open(browser, dist, "constellation", dark, reduced);
    const res = { errors, ok };
    try {
        if (!ok || !(await page.evaluate(() => typeof window.__c.value?.pause === "function"))) return { ...res, noPause: true };
        await page.waitForTimeout(800);
        const box = await page.locator("#c canvas").boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.move(box.x + box.width / 2 + 4, box.y + box.height / 2 + 2, { steps: 4 });
        await page.waitForTimeout(400);
        Object.assign(res, await page.evaluate(async (S) => {
            const sample = eval(S);
            const run = (await sample(120, false)).at(-1);
            window.__c.value.pause();
            await new Promise((r) => setTimeout(r, 250));
            const parked = (await sample(60, false)).at(-1);
            window.__props.opacityCeiling = 0.99;
            const held = await sample(600, false);
            const first = held.find((f) => f.ink !== parked.ink) ?? held[0];
            return { inkRunning: run.ink, inkParked: parked.ink, inkFirstHeld: first.ink, firstHeldShare: +((parked.ink - first.ink) / parked.ink).toFixed(4), inkLast: held.at(-1).ink, lastShare: +((parked.ink - held.at(-1).ink) / parked.ink).toFixed(4) };
        }, S));
    } finally { await ctx.close(); }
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
                try { rec.builds[name][key] = await pointerCell(browser, dist, dark, reduced); } catch (e) { rec.builds[name][key] = { error: String(e).slice(0, 300) }; }
                console.log(engine, name, key, JSON.stringify(rec.builds[name][key]).slice(0, 400));
                writeFileSync(out, JSON.stringify(rec, null, 1));
            }
        }
    } finally {
        await browser.close();
        writeFileSync(out, JSON.stringify(rec, null, 1));
    }
})().catch((e) => { console.error(e); process.exit(1); });
