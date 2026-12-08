// The round-3 critic's second probe, on the built library (base and cure):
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
<link rel="stylesheet" href="/dist/${surface === "aurora" ? "aurora" : "constellation"}.css">
<script type="importmap">${JSON.stringify({ imports: IMPORTS })}</script>
<style>html,body{margin:0;background:Canvas;color:CanvasText} #c{width:480px;height:320px;position:relative}</style>
</head><body><div id="app"></div>
<script type="module">
import { createApp, h, ref, reactive } from "vue";
const surface = ${JSON.stringify(surface)};
const c = ref(null); window.__c = c;
if (surface === "aurora") {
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

async function driftCell(browser, dist, dark, reduced) {
    const { ctx, page, errors, ok } = await open(browser, dist, "drift", dark, reduced);
    const res = { errors, ok };
    try {
        if (!ok) return res;
        // Wait for a leg (under reduced motion there is none: read 2.5 s and move on).
        res.legStarted = await page.waitForFunction(() => (window.__c.value?.field?.pinnedDrift?.legStart ?? -1) >= 0, null, { timeout: reduced ? 2500 : 6000 }).then(() => true, () => false);
        if (res.legStarted) await page.waitForTimeout(500);
        Object.assign(res, await page.evaluate(async (P) => {
            const pin = eval(P);
            const before = await pin(250);
            window.__s.ceiling = 0.9;
            const after = await pin(600);
            const speeds = (r) => r.slice(1).map((f, i) => Math.hypot(f.x - r[i].x, f.y - r[i].y));
            const med = (a) => { const s = [...a].sort((p, q) => p - q); return s.length ? +s[s.length >> 1].toFixed(3) : null; };
            const sa = speeds(after);
            return {
                speedBefore: med(speeds(before)),
                speedAfterFirst10: med(sa.slice(0, 10)),
                firstSteps: sa.slice(0, 6).map((v) => +v.toFixed(3)),
                movedAfter: +sa.reduce((a, b) => a + b, 0).toFixed(2),
                legBefore: before.at(-1).leg,
                legAfter: after.at(-1).leg,
                anchorShift: +Math.hypot(after.at(-1).ax - before.at(-1).ax, after.at(-1).ay - before.at(-1).ay).toFixed(2),
                frames: [before.length, after.length],
            };
        }, `(${PIN})`));
    } finally {
        await ctx.close();
    }
    return res;
}

async function pointerCell(browser, dist, dark, reduced, pointer) {
    const { ctx, page, errors, ok } = await open(browser, dist, "pointer", dark, reduced, pointer ? "?pointer" : "");
    const res = { errors, ok, pointer };
    try {
        if (!ok) return res;
        if (!(await page.evaluate(() => typeof window.__c.value?.pause === "function"))) return { ...res, noPause: true };
        await page.waitForTimeout(800);
        const box = await page.locator("#c canvas").boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.move(box.x + box.width / 2 + 6, box.y + box.height / 2 + 3, { steps: 6 });
        await page.waitForTimeout(400);
        Object.assign(res, await page.evaluate(async (S) => {
            const ink = eval(S);
            const run = (await ink(120)).at(-1);
            window.__c.value.pause();
            await new Promise((r) => setTimeout(r, 250));
            const parked = (await ink(60)).at(-1);
            window.__s.link = 134;
            const held = await ink(700);
            const firstChanged = held.find((f) => f.ink !== parked.ink);
            const share = (v) => +((parked.ink - v) / parked.ink).toFixed(4);
            return { inkRunning: run.ink, inkParked: parked.ink, firstChangedAt: firstChanged?.t ?? null, firstChangedShare: firstChanged ? share(firstChanged.ink) : 0, lastShare: share(held.at(-1).ink), heldFrames: held.length };
        }, `(${INK})`));
    } finally {
        await ctx.close();
    }
    return res;
}

async function auroraCell(browser, dist, dark, reduced) {
    const { ctx, page, errors, ok } = await open(browser, dist, "aurora", dark, reduced);
    const res = { errors, ok };
    try {
        if (!ok) return res;
        await page.waitForTimeout(1500);
        res.settledAtStart = await page.evaluate(() => { const s = window.__c.value.isSettled; return !!(s.value ?? s); });
        res.changeThenPause = await page.evaluate(async (S) => {
            const settle = eval(S);
            window.__cfg.nuclei[0].x = window.__cfg.nuclei[0].x > 0.5 ? 0.2 : 0.8;
            await new Promise((r) => setTimeout(r, 60));
            window.__c.value.pause();
            const r = await settle(2500);
            return { firstSettledMs: r.find((x) => x.settled)?.t ?? null, frames: r.length, last: r.at(-1).settled };
        }, `(${SETTLE})`);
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
                const cell = (rec.builds[name][key] = {});
                for (const c of CELLS) {
                    try {
                        if (c === "drift") cell.drift = await driftCell(browser, dist, dark, reduced);
                        else if (c === "pointer") { cell.pointerOn = await pointerCell(browser, dist, dark, reduced, true); cell.pointerOff = await pointerCell(browser, dist, dark, reduced, false); }
                        else if (c === "aurora") cell.aurora = await auroraCell(browser, dist, dark, reduced);
                    } catch (e) { cell[c] = { error: String(e).slice(0, 300) }; }
                }
                console.log(engine, name, key, JSON.stringify(cell).slice(0, 600));
                writeFileSync(out, JSON.stringify(rec, null, 1));
            }
        }
    } finally {
        await browser.close();
        writeFileSync(out, JSON.stringify(rec, null, 1));
    }
})().catch((e) => { console.error(e); process.exit(1); });
