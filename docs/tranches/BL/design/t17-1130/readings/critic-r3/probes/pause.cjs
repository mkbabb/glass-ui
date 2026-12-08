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
  window.__props = reactive({ seed: "probe", count: 32, pointerReactive: false, link: 132, freeze: new URLSearchParams(location.search).has("freeze") ? true : undefined });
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

async function auroraCell(browser, dist, dark, reduced) {
    const { ctx, page, errors, ok } = await open(browser, dist, "aurora", dark, reduced);
    const res = { errors, ok };
    try {
        if (!ok) return res;
        await page.waitForFunction(() => window.__c.value?.isArmed?.value ?? window.__c.value?.isArmed, null, { timeout: 30000 }).catch(() => (res.unarmed = true));
        await page.waitForTimeout(1500);
        res.settledAtStart = await page.evaluate(() => { const s = window.__c.value.isSettled; return !!(s.value ?? s); });
        // A change, then a pause 60 ms later; the beacon read for 2.5 s held.
        res.changeThenPause = await page.evaluate(async (S) => {
            const settle = eval(S);
            window.__cfg.nuclei[0].x = window.__cfg.nuclei[0].x > 0.5 ? 0.2 : 0.8;
            await new Promise((r) => setTimeout(r, 60));
            window.__c.value.pause();
            const r = await settle(2500);
            return { firstSettledMs: r.find((x) => x.settled)?.t ?? null, frames: r.length, last: r.at(-1).settled };
        }, `(${SETTLE})`);
        // Held: is the picture still?
        const a = PNG.sync.read(await page.screenshot({ clip: CLIP }));
        await page.waitForTimeout(700);
        const b = PNG.sync.read(await page.screenshot({ clip: CLIP }));
        res.heldStill = dist2(a, b);
        // A change while paused.
        res.pauseThenChange = await page.evaluate(async (S) => {
            const settle = eval(S);
            window.__cfg.nuclei[0].y = window.__cfg.nuclei[0].y > 0.5 ? 0.2 : 0.8;
            const r = await settle(2500);
            return { firstSettledMs: r.find((x) => x.settled)?.t ?? null, frames: r.length, last: r.at(-1).settled };
        }, `(${SETTLE})`);
        // Resume: the picture runs on.
        await page.evaluate(() => window.__c.value.resume());
    } finally {
        await ctx.close();
    }
    return res;
}

async function blobCell(browser, dist, dark, reduced) {
    const { ctx, page, errors, ok } = await open(browser, dist, "blob", dark, reduced);
    const res = { errors, ok };
    try {
        if (!ok) return res;
        await page.waitForTimeout(2500);
        const shot = async () => PNG.sync.read(await page.screenshot({ clip: CLIP }));
        // The body's share of the stage: pixels that differ from the corner's ground.
        const area = (img) => { const g = [img.data[0], img.data[1], img.data[2]]; let n = 0; for (let i = 0; i < img.data.length; i += 4) if (Math.abs(img.data[i] - g[0]) + Math.abs(img.data[i + 1] - g[1]) + Math.abs(img.data[i + 2] - g[2]) > 24) n++; return n; };
        const run0 = []; for (let i = 0; i < 4; i++) { run0.push(area(await shot())); await page.waitForTimeout(150); }
        res.areaRunningBefore = run0;
        const t0 = await page.evaluate(() => { window.__cfg.geometry.bodyRadius = 0.12; return performance.now(); });
        await page.waitForTimeout(40);
        await page.evaluate(() => window.__c.value.pause());
        await page.waitForTimeout(1500);
        const p1 = await shot();
        await page.waitForTimeout(800);
        const p2 = await shot();
        res.heldArea = [area(p1), area(p2)];
        res.heldStill = dist2(p1, p2);
        await page.evaluate(() => window.__c.value.resume());
        await page.waitForTimeout(2500);
        const run1 = []; for (let i = 0; i < 4; i++) { run1.push(area(await shot())); await page.waitForTimeout(150); }
        res.areaRunningAfter = run1;
    } finally {
        await ctx.close();
    }
    return res;
}

async function constellationCell(browser, dist, dark, reduced) {
    const res = {};
    const S = `(${SAMPLE})`;
    // 1. Paused, a new link: the ink arrives over frames and no node moves.
    {
        const { ctx, page, errors, ok } = await open(browser, dist, "constellation", dark, reduced);
        try {
            res.linkPaused = { errors, ok };
            if (ok && await page.evaluate(() => typeof window.__c.value?.pause === "function")) {
                await page.waitForTimeout(800);
                Object.assign(res.linkPaused, await page.evaluate(async (S) => {
                    const sample = eval(S);
                    window.__c.value.pause();
                    await sample(400, false);
                    const before = (await sample(100, true)).at(-1);
                    window.__props.link = 260;
                    const r = await sample(800, true);
                    const moved = Math.max(0, ...r.flatMap((f) => f.nodes.map((n, i) => Math.hypot(n[0] - before.nodes[i][0], n[1] - before.nodes[i][1]))));
                    const inks = r.map((f) => f.ink);
                    const total = inks.at(-1) - before.ink;
                    let step = 0; for (let i = 0; i < inks.length; i++) step = Math.max(step, Math.abs(inks[i] - (i ? inks[i - 1] : before.ink)));
                    return { inkBefore: before.ink, inkAfter: inks.at(-1), maxStepShare: total ? +(step / Math.abs(total)).toFixed(3) : null, nodeMovedPx: +moved.toFixed(2), frames: r.length };
                }, S));
            } else res.linkPaused.noPause = true;
        } finally { await ctx.close(); }
    }
    // 2. A new seed, a pause 60 ms later, a resume 120 ms after that: no frame jumps.
    {
        const { ctx, page, errors, ok } = await open(browser, dist, "constellation", dark, reduced);
        try {
            res.resumeMidFade = { errors, ok };
            if (ok && await page.evaluate(() => typeof window.__c.value?.pause === "function")) {
                await page.waitForTimeout(800);
                Object.assign(res.resumeMidFade, await page.evaluate(async (S) => {
                    const sample = eval(S);
                    const before = (await sample(150, false)).at(-1);
                    window.__props.seed = "other";
                    const p = sample(1600, false);
                    setTimeout(() => window.__c.value.pause(), 60);
                    setTimeout(() => window.__c.value.resume(), 180);
                    const r = await p;
                    let step = 0; for (let i = 0; i < r.length; i++) step = Math.max(step, Math.abs(r[i].ink - (i ? r[i - 1].ink : before.ink)));
                    const lastPeak = r.at(-1).peak;
                    const minPeak = Math.min(...r.map((f) => f.peak));
                    return { inkBefore: before.ink, peakBefore: before.peak, maxStepShare: +(step / before.ink).toFixed(3), minPeak, lastPeak, frames: r.length };
                }, S));
            } else res.resumeMidFade.noPause = true;
        } finally { await ctx.close(); }
    }
    // 3. Frozen, a new count: a fade over held frames, then the loop parks.
    {
        const { ctx, page, errors, ok } = await open(browser, dist, "constellation", dark, reduced, "?freeze");
        try {
            res.frozenCount = { errors, ok };
            if (ok) {
                await page.waitForTimeout(800);
                Object.assign(res.frozenCount, await page.evaluate(async (S) => {
                    const sample = eval(S);
                    const before = (await sample(100, false)).at(-1);
                    window.__props.count = 48;
                    const r = await sample(2400, false);
                    let step = 0; for (let i = 0; i < r.length; i++) step = Math.max(step, Math.abs(r[i].ink - (i ? r[i - 1].ink : before.ink)));
                    const tail = r.filter((f) => f.t > 1900);
                    const tailStill = tail.every((f) => f.ink === tail[0].ink);
                    const landedMs = r.find((f, i) => i > 3 && f.peak >= before.peak - 2 && r.slice(i).every((g) => g.ink === f.ink))?.t ?? null;
                    return { landedMs, nodes: window.__c.value.field.nodes.length, inkBefore: before.ink, peakBefore: before.peak, maxStepShare: +(step / before.ink).toFixed(3), lastPeak: r.at(-1).peak, tailStill, frames: r.length };
                }, S));
            }
        } finally { await ctx.close(); }
    }
    // 4. Two seeds 60 ms apart: no cut, and the field that lands is the last seed's own.
    {
        const { ctx, page, errors, ok } = await open(browser, dist, "constellation", dark, reduced);
        try {
            res.twoSeeds = { errors, ok };
            if (ok) {
                await page.waitForTimeout(800);
                Object.assign(res.twoSeeds, await page.evaluate(async (S) => {
                    const sample = eval(S);
                    const before = (await sample(150, false)).at(-1);
                    window.__props.seed = "b";
                    setTimeout(() => (window.__props.seed = "c"), 60);
                    const r = await sample(1500, false);
                    let step = 0; for (let i = 0; i < r.length; i++) step = Math.max(step, Math.abs(r[i].ink - (i ? r[i - 1].ink : before.ink)));
                    return { maxStepShare: +(step / before.ink).toFixed(3), peakBefore: before.peak, lastPeak: r.at(-1).peak, frames: r.length };
                }, S));
            }
        } finally { await ctx.close(); }
    }
    return res;
}

(async () => {
    const browser = await pw[engine].launch(engine !== "webkit" && process.env.CRIT_GPU ? { args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] } : {});
    const rec = { engine, version: browser.version(), gpu: !!process.env.CRIT_GPU, at: new Date().toISOString(), builds: {} };
    const surfaces = (process.env.CRIT_SURFACES ?? "aurora,blob,constellation").split(",");
    try {
        for (const b of builds) {
            const [name, dist] = b.split("=");
            rec.builds[name] = {};
            for (const dark of [false, true]) for (const reduced of [false, true]) {
                const key = `${dark ? "dark" : "light"}${reduced ? "-reduced" : ""}`;
                if (process.env.CRIT_KEYS && !process.env.CRIT_KEYS.split(",").includes(key)) continue;
                const cell = (rec.builds[name][key] = {});
                for (const s of surfaces) {
                    try {
                        cell[s] = await (s === "aurora" ? auroraCell : s === "blob" ? blobCell : constellationCell)(browser, dist, dark, reduced);
                    } catch (e) { cell[s] = { error: String(e).slice(0, 300) }; }
                    console.log(engine, name, key, s, JSON.stringify(cell[s]).slice(0, 400));
                    writeFileSync(out, JSON.stringify(rec, null, 1));
                }
            }
        }
    } finally {
        await browser.close();
        writeFileSync(out, JSON.stringify(rec, null, 1));
    }
    console.log("wrote", out);
})().catch((e) => { console.error(e); process.exit(1); });
