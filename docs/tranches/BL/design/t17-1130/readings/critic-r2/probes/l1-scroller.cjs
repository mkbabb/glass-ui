// Critic probe, round 2: Constellation (a count change, a pause mid-fade, a link change) and
// useScrollProgress({ scroller }) on the BUILT library in a real engine, light and dark,
// with and without reduced motion. node l1-scroller.cjs <chromium|webkit> <dist dir> <vue esm> <out.json>
// One browser per run; a new context per cell; all closed in finally.
const { readFileSync, existsSync, writeFileSync } = require("node:fs");
const { resolve, extname } = require("node:path");
const pw = require("playwright");
const [engine, dist, vueEsm, out] = process.argv.slice(2);
const HOST = "http://probe.local";
const PAGE = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/dist/constellation.css">
<script type="importmap">{"imports":{"vue":"/vue.js"}}</script>
<style>html,body{margin:0;background:Canvas;color:CanvasText} #c{width:480px;height:320px;position:relative} #s{width:300px;height:200px;overflow:auto} .row{height:100px}</style>
</head><body><div id="app"></div>
<script type="module">
import { createApp, h, ref, reactive, nextTick } from "vue";
import { Constellation } from "/dist/constellation.js";
import { useScrollProgress } from "/dist/motion-core.js";
window.__props = reactive({ seed: "probe", count: 24, pointerReactive: false, link: 132 });
window.__scroller = ref(null);
const App = { setup() {
  const c = ref(null);
  const progress = useScrollProgress({ scroller: window.__scroller });
  window.__progress = progress; window.__c = c;
  return () => h("div", [
    h("div", { id: "c" }, [h(Constellation, { ...window.__props, ref: c })]),
    h("div", { id: "s", ref: window.__scroller }, Array.from({ length: 5 }, (_, i) => h("div", { class: "row" }, "row " + i))),
  ]);
} };
createApp(App).mount("#app");
window.__ready = true;
</script></body></html>`;

// The canvas's ink: the sum of its alpha channel, read each animation frame.
const SAMPLE = (ms) => new Promise((done) => {
    const cv = document.querySelector("#c canvas");
    const g = document.createElement("canvas"); g.width = 120; g.height = 80;
    const gx = g.getContext("2d", { willReadFrequently: true });
    const out = []; const t0 = performance.now();
    const step = () => {
        gx.clearRect(0, 0, 120, 80); gx.drawImage(cv, 0, 0, 120, 80);
        const d = gx.getImageData(0, 0, 120, 80).data; let a = 0; for (let i = 3; i < d.length; i += 4) a += d[i];
        out.push({ t: Math.round(performance.now() - t0), ink: a });
        if (performance.now() - t0 < ms) requestAnimationFrame(step); else done(out);
    };
    requestAnimationFrame(step);
});

async function cell(browser, dark, reduced) {
    const ctx = await browser.newContext({ viewport: { width: 800, height: 700 }, colorScheme: dark ? "dark" : "light", reducedMotion: reduced ? "reduce" : "no-preference" });
    const res = {};
    try {
        await ctx.route(HOST + "/**", (route) => {
            const p = new URL(route.request().url()).pathname;
            if (p === "/" ) return route.fulfill({ status: 200, body: PAGE, headers: { "content-type": "text/html" } });
            if (p === "/vue.js") return route.fulfill({ status: 200, body: readFileSync(vueEsm), headers: { "content-type": "text/javascript" } });
            const f = resolve(dist, "." + p.replace(/^\/dist/, ""));
            if (!existsSync(f)) return route.fulfill({ status: 404 });
            if (extname(f) === ".css" && route.request().resourceType() === "script") return route.fulfill({ status: 200, body: "", headers: { "content-type": "text/javascript" } });
            route.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": extname(f) === ".css" ? "text/css" : "text/javascript" } });
        });
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        if (dark) await page.addInitScript(() => document.addEventListener("DOMContentLoaded", () => document.documentElement.classList.add("dark")));
        await page.goto(HOST + "/");
        page.on("console", (m) => errors.push("console:" + m.type() + ":" + m.text().slice(0, 200)));
        page.on("requestfailed", (r) => errors.push("failed:" + r.url()));
        page.on("response", (r) => { if (r.status() >= 400) errors.push("http" + r.status() + ":" + r.url()); });
        const ok = await page.waitForFunction(() => window.__ready && document.querySelector("#c canvas"), null, { timeout: 15000 }).then(() => true, () => false);
        if (!ok) { res.imports = await page.evaluate(async () => { const o = {}; for (const m of ["vue", "/dist/constellation.js", "/dist/motion-core.js"]) { try { const x = await import(m); o[m] = Object.keys(x).slice(0, 8); } catch (e) { o[m] = "ERR " + String(e).slice(0, 300); } } o.ready = !!window.__ready; o.scripts = document.scripts.length; return o; }); res.errors = errors; res.dom = await page.evaluate(() => document.body.innerHTML.slice(0, 600)); return res; }
        await page.waitForTimeout(1200);
        // 1. a new count: the canvas ink each frame.
        res.count = await page.evaluate(async (S) => {
            const sample = eval(S);
            const before = await sample(150);
            window.__props.count = 40;
            const after = await sample(1600);
            return { before: before.at(-1).ink, after };
        }, `(${SAMPLE})`);
        // 2. link 132 -> 260 (motion runs, so read the ink one frame on, against 500 ms on).
        res.link = await page.evaluate(async (S) => {
            const sample = eval(S);
            const b = await sample(120);
            window.__props.link = 260;
            const a = await sample(600);
            return { before: b.at(-1).ink, first: a[0].ink, second: a[1]?.ink, last: a.at(-1).ink };
        }, `(${SAMPLE})`);
        // 2b. opacityCeiling 1 -> 0.4, the same reading.
        res.opacity = await page.evaluate(async (S) => {
            const sample = eval(S);
            const b = await sample(120);
            window.__props.opacityCeiling = 0.4;
            const a = await sample(600);
            window.__props.opacityCeiling = 1;
            await sample(300);
            return { before: b.at(-1).ink, first: a[0].ink, second: a[1]?.ink, last: a.at(-1).ink };
        }, `(${SAMPLE})`);
        // 3. a pause landing mid-fade.
        res.pauseMidFade = await page.evaluate(async (S) => {
            const sample = eval(S);
            const b = await sample(150);
            window.__props.seed = "other";
            await new Promise((r) => setTimeout(r, 90));
            window.__c.value.pause();
            const held = await sample(1500);
                        // a link change while held
            window.__props.link = 132;
            const heldLink = await sample(400);
            window.__c.value.resume();
            const after = await sample(1500);
            return { before: b.at(-1).ink, heldFirst: held[0].ink, heldLast: held.at(-1).ink, heldMin: Math.min(...held.map((x) => x.ink)), heldLinkFirst: heldLink[0].ink, heldLinkLast: heldLink.at(-1).ink, afterLast: after.at(-1).ink };
        }, `(${SAMPLE})`);
        // 4. the scroller's own progress.
        res.scroller = await page.evaluate(async () => {
            const raf2 = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            const s = document.querySelector("#s");
            const read = [];
            await raf2(); read.push(["start", window.__progress.value]);
            s.scrollTop = 150; s.dispatchEvent(new Event("scroll")); await raf2(); read.push(["half", window.__progress.value, s.scrollTop, s.scrollHeight - s.clientHeight]);
            s.scrollTop = 1e6; await raf2(); read.push(["end", window.__progress.value]);
            for (let i = 0; i < 3; i++) { const r = document.createElement("div"); r.className = "row"; r.textContent = "late " + i; s.appendChild(r); }
            await raf2(); await raf2(); read.push(["appended", window.__progress.value, s.scrollTop, s.scrollHeight - s.clientHeight]);
            s.firstElementChild.style.height = "400px"; await raf2(); await raf2(); read.push(["grown", window.__progress.value, s.scrollTop, s.scrollHeight - s.clientHeight]);
            return read;
        });
        res.errors = errors;
    } finally {
        await ctx.close();
    }
    return res;
}

(async () => {
    const browser = await pw[engine].launch();
    const rec = { engine, at: new Date().toISOString(), cells: {} };
    try {
        for (const dark of [false, true]) for (const reduced of [false, true]) {
            rec.cells[`${dark ? "dark" : "light"}${reduced ? "-reduced" : ""}`] = await cell(browser, dark, reduced);
        }
    } finally {
        await browser.close();
    }
    writeFileSync(out, JSON.stringify(rec, null, 1));
    console.log("wrote", out);
})().catch((e) => { console.error(e); process.exit(1); });
