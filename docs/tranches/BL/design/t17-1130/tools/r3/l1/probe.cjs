// Constellation in a real engine, on the built library: a change and then a pause, and a new
// link or opacity ceiling with motion, under reduced motion and while paused. Each cell reads
// the canvas every animation frame: its ink (the sum of its alpha) and its peak (the largest
// alpha, which a node's centre reaches at full presence).
// node probe.cjs <chromium|webkit> <out.json> <name=dist dir>...
// One browser per run; a new context per cell, closed in a finally; the browser closed in a finally.
const { readFileSync, existsSync, writeFileSync } = require("node:fs");
const { resolve, extname } = require("node:path");
const pw = require("playwright");
const [engine, out, ...builds] = process.argv.slice(2);
const VUE = "/Users/mkbabb/Programming/glass-ui/node_modules/vue/dist/vue.esm-browser.prod.js";
const HOST = "http://l1.probe";
const PAGE = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/dist/constellation.css">
<script type="importmap">{"imports":{"vue":"/vue.js"}}</script>
<style>html,body{margin:0;background:Canvas;color:CanvasText} #c{width:480px;height:320px;position:relative}</style>
</head><body><div id="app"></div>
<script type="module">
import { createApp, h, ref, reactive } from "vue";
import { Constellation } from "/dist/constellation.js";
window.__props = reactive({ seed: "probe", count: 32, pointerReactive: false, link: 132, opacityCeiling: 1 });
const c = ref(null); window.__c = c;
createApp({ setup: () => () => h("div", { id: "c" }, [h(Constellation, { ...window.__props, ref: c })]) }).mount("#app");
window.__ready = true;
</script></body></html>`;

// Reads the canvas each animation frame for ms milliseconds.
const SAMPLE = (ms) => new Promise((done) => {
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
        read.push({ t: Math.round(performance.now() - t0), ink, peak });
        if (performance.now() - t0 < ms) requestAnimationFrame(step); else done(read);
    };
    requestAnimationFrame(step);
});

async function cell(browser, dist, dark, reduced) {
    const ctx = await browser.newContext({ viewport: { width: 640, height: 480 }, colorScheme: dark ? "dark" : "light", reducedMotion: reduced ? "reduce" : "no-preference" });
    const res = { errors: [] };
    try {
        await ctx.route(HOST + "/**", (route) => {
            const p = new URL(route.request().url()).pathname;
            if (p === "/") return route.fulfill({ status: 200, body: PAGE, headers: { "content-type": "text/html" } });
            if (p === "/vue.js") return route.fulfill({ status: 200, body: readFileSync(VUE), headers: { "content-type": "text/javascript" } });
            const f = resolve(dist, "." + p.replace(/^\/dist/, ""));
            if (!existsSync(f)) return route.fulfill({ status: 404 });
            // The library's modules import their own sheets; the page links the sheet.
            if (extname(f) === ".css" && route.request().resourceType() === "script") return route.fulfill({ status: 200, body: "", headers: { "content-type": "text/javascript" } });
            route.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": extname(f) === ".css" ? "text/css" : "text/javascript" } });
        });
        const page = await ctx.newPage();
        page.on("pageerror", (e) => res.errors.push(String(e).slice(0, 200)));
        page.on("console", (m) => m.type() === "error" && res.errors.push("console: " + m.text().slice(0, 200)));
        page.on("response", (r) => { if (r.status() >= 400) res.errors.push(`http ${r.status()} ${r.url()}`); });
        if (dark) await page.addInitScript(() => document.addEventListener("DOMContentLoaded", () => document.documentElement.classList.add("dark")));
        await page.goto(HOST + "/");
        const ok = await page.waitForFunction(() => window.__ready && document.querySelector("#c canvas")?.width > 0, null, { timeout: 15000 }).then(() => true, () => false);
        if (!ok) {
            res.unready = await page.evaluate(() => ({
                ready: !!window.__ready,
                canvases: [...document.querySelectorAll("canvas")].map((c) => [c.width, c.height, c.clientWidth, c.clientHeight]),
                html: document.body.innerHTML.slice(0, 300),
            }));
            return res;
        }
        await page.waitForTimeout(1000);
        const S = `(${SAMPLE})`;
        const hasPause = await page.evaluate(() => typeof window.__c.value?.pause === "function");
        res.hasPause = hasPause;
        // 1. A new seed, then a pause 90 ms later: the held frames.
        if (hasPause) res.pauseMidChange = await page.evaluate(async (S) => {
            const sample = eval(S);
            const before = (await sample(150)).at(-1);
            window.__props.seed = "other";
            await new Promise((r) => setTimeout(r, 90));
            window.__c.value.pause();
            const held = await sample(1500);
            window.__c.value.resume();
            await sample(600);
            return { before, held };
        }, S);
        // 2. A new link and then a new opacity ceiling, with the field running.
        const change = async (prop, to, back, pausedFirst) => page.evaluate(async ([S, prop, to, back, pausedFirst]) => {
            const sample = eval(S);
            if (pausedFirst) { window.__c.value.pause(); await sample(200); }
            const before = (await sample(150)).at(-1);
            window.__props[prop] = to;
            const after = await sample(700);
            window.__props[prop] = back;
            await sample(700);
            if (pausedFirst) { window.__c.value.resume(); await sample(300); }
            return { before, after };
        }, [S, prop, to, back, pausedFirst]);
        res.link = await change("link", 260, 132, false);
        res.ceiling = await change("opacityCeiling", 0.4, 1, false);
        if (hasPause) {
            res.linkPaused = await change("link", 260, 132, true);
            res.ceilingPaused = await change("opacityCeiling", 0.4, 1, true);
        }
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
            const only = process.env.L1_CELL;
            for (const dark of [false, true]) for (const reduced of [false, true]) {
                if (only && only !== `${dark ? "dark" : "light"}${reduced ? "-reduced" : ""}`) continue;
                const key = `${dark ? "dark" : "light"}${reduced ? "-reduced" : ""}`;
                rec.builds[name][key] = await cell(browser, dist, dark, reduced);
                console.log(engine, name, key, "done");
            }
        }
    } finally {
        await browser.close();
    }
    writeFileSync(out, JSON.stringify(rec));
    console.log("wrote", out);
})().catch((e) => { console.error(e); process.exit(1); });
