// frame-cost.mjs <engine> <out.json> <target>
//
// What the morph costs per frame with and without the three `will-change: transform`
// rules 11.1.2 sets while the dock morphs (the root, layers.css; the persistent end and
// the layers, shape.css). One build of the witness page (tools/harness, built by
// tools/build-witness.sh against the cure, which has no such rule); the "rules" variant
// adds the three declarations back with a style tag, so the two variants differ in
// those declarations only. Real clock: nothing is faked.
//
// Cells: the tracker's placement at 390 (touch: a tap on the folded face opens, a tap on
// the page folds) and at 1440 (desk face, mouse: hover opens, a click on the page folds);
// in Chromium also 390 with the main thread slowed four times (CDP CPU throttling), as a
// stand-in for a phone. Three rounds per cell, the variants alternating which goes first,
// two opens and two folds per page: six opens and six folds per variant and cell.
//
// Per morph (from `[data-morphing]` set to cleared): every animation frame's timestamp,
// and for each frame the time from that frame's animation callback to the first task
// after it, which runs once the frame's rendering work on the main thread is done (style,
// layout, paint and, in WebKit, the layer flush). In Chromium the run is also traced, and
// the trace's Paint, raster and layer-update events are summed per variant.
//
// One browser per run, a new context per page, all closed in a finally. Playwright's
// WebKit is not Safari, and the headless Chromium shell rasters in software.
//   Chromium: ~/.claude/guard/guarded --timeout 30 --cpu-cores 0 -- node frame-cost.mjs chromium ../readings/r2-frame-cost-chromium.json w2-cure
//   WebKit:   ~/.claude/guard/guarded --exclusive webkit --timeout 30 --cpu-cores 0 -- node frame-cost.mjs webkit ../readings/r2-frame-cost-webkit.json w2-cure
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { routeTree } from "./serve.mjs";

const [engineName, outPath, label] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const TREES = join(dirname(fileURLToPath(import.meta.url)), "..", "trees");
const RULES = `
.glass-dock[data-morphing] { will-change: transform; }
.glass-dock[data-morphing] > .dock-controls > .dock-persistent,
.glass-dock[data-morphing] > .dock-controls > .dock-layers { will-change: transform; }`;
const TRACE_NAMES = ["Paint", "RasterTask", "PaintArtifactCompositor::Update", "Layerize", "UpdateLayerTree", "Layout", "PrePaint", "Commit"];

const INIT = () => {
    const F = { morphs: [], cur: null };
    window.__F = F;
    const start = (root) => {
        const m = { t0: performance.now(), ts: [], post: [], open: root.classList.contains("expanded") };
        F.cur = m;
        const ch = new MessageChannel();
        ch.port1.onmessage = (e) => m.post.push(performance.now() - e.data);
        const tick = (ts) => {
            if (F.cur !== m) return;
            m.ts.push(ts);
            ch.port2.postMessage(performance.now());
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    const watch = () => {
        const root = document.querySelector(".glass-dock");
        if (!root) return void requestAnimationFrame(watch);
        new MutationObserver(() => {
            const on = root.hasAttribute("data-morphing");
            if (on && !F.cur) start(root);
            else if (!on && F.cur) {
                F.cur.t1 = performance.now();
                F.morphs.push(F.cur);
                F.cur = null;
            }
        }).observe(root, { attributes: true, attributeFilter: ["data-morphing"] });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch);
    else watch();
};

const q = (xs, p) => {
    if (!xs.length) return null;
    const s = [...xs].sort((a, b) => a - b);
    return Math.round(s[Math.min(s.length - 1, Math.floor(p * (s.length - 1) + 0.5))] * 100) / 100;
};

async function cell(browser, w, variant, throttle) {
    const desk = w >= 768;
    const ctx = await browser.newContext({
        viewport: { width: w, height: desk ? 900 : 844 },
        deviceScaleFactor: desk ? 2 : 3,
        isMobile: !desk,
        hasTouch: !desk,
        colorScheme: "light",
        reducedMotion: "no-preference",
    });
    let tracing = false;
    try {
        await ctx.addInitScript(INIT);
        const base = await routeTree(ctx, label, join(TREES, label));
        const page = await ctx.newPage();
        await page.goto(`${base}/?place=tracker&collapse=closed${desk ? "&desk=1" : ""}`);
        await page.waitForSelector(".glass-dock");
        await page.evaluate(() => document.fonts.ready);
        if (variant === "rules") await page.addStyleTag({ content: RULES });
        await page.waitForTimeout(600);
        if (throttle && engineName === "chromium") {
            const cdp = await ctx.newCDPSession(page);
            await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
        }
        if (engineName === "chromium") {
            await browser.startTracing(page, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "cc", "blink"] });
            tracing = true;
        }
        const face = async () => {
            const b = await page.locator(".glass-dock .dock-layer--summary").boundingBox();
            return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        };
        for (let i = 0; i < 2; i++) {
            const c = await face();
            if (desk) await page.mouse.move(c.x, c.y, { steps: 2 });
            else await page.touchscreen.tap(c.x, c.y);
            await page.waitForTimeout(desk ? 1100 : 900);
            if (desk) {
                await page.mouse.move(8, 300, { steps: 2 });
                await page.mouse.click(8, 300);
            } else await page.touchscreen.tap(4, 200);
            await page.waitForTimeout(desk ? 1100 : 900);
        }
        let trace = null;
        if (tracing) {
            tracing = false;
            const buf = await browser.stopTracing();
            const events = JSON.parse(buf.toString()).traceEvents ?? [];
            trace = {};
            for (const e of events) {
                if (e.ph !== "X" || !TRACE_NAMES.includes(e.name)) continue;
                const t = (trace[e.name] ??= { n: 0, ms: 0 });
                t.n++;
                t.ms += (e.dur ?? 0) / 1000;
            }
            for (const t of Object.values(trace)) t.ms = Math.round(t.ms * 100) / 100;
        }
        const morphs = await page.evaluate(() => window.__F.morphs);
        const willChange = await page.evaluate(() => {
            const root = document.querySelector(".glass-dock");
            root.setAttribute("data-morphing", "");
            const read = [root, root.querySelector(".dock-layers"), root.querySelector(".dock-persistent")].map((el) => (el ? getComputedStyle(el).willChange : null));
            root.removeAttribute("data-morphing");
            return read;
        });
        await page.close();
        return { w, variant, throttle: throttle ?? 1, willChange, morphs, trace };
    } finally {
        if (tracing) await browser.stopTracing().catch(() => {});
        await ctx.close();
    }
}

function summarise(rows) {
    const out = [];
    const keys = [...new Set(rows.map((r) => `${r.w}|${r.throttle}`))];
    for (const key of keys) {
        for (const variant of ["none", "rules"]) {
            const rs = rows.filter((r) => `${r.w}|${r.throttle}` === key && r.variant === variant);
            const morphs = rs.flatMap((r) => r.morphs);
            const intervals = morphs.flatMap((m) => m.ts.slice(1).map((t, i) => t - m.ts[i]));
            const post = morphs.flatMap((m) => m.post);
            const trace = {};
            for (const r of rs) for (const [name, t] of Object.entries(r.trace ?? {})) {
                const s = (trace[name] ??= { n: 0, ms: 0 });
                s.n += t.n;
                s.ms += t.ms;
            }
            for (const t of Object.values(trace)) {
                t.msPerMorph = Math.round((t.ms / Math.max(1, morphs.length)) * 100) / 100;
                t.ms = Math.round(t.ms * 100) / 100;
            }
            const [w, throttle] = key.split("|").map(Number);
            out.push({
                w,
                throttle,
                variant,
                willChange: rs[0]?.willChange,
                morphs: morphs.length,
                opens: morphs.filter((m) => m.open).length,
                framesPerMorph: q(morphs.map((m) => m.ts.length), 0.5),
                msPerMorph: q(morphs.map((m) => m.t1 - m.t0), 0.5),
                interval: { median: q(intervals, 0.5), p95: q(intervals, 0.95), max: q(intervals, 1), over20: intervals.filter((x) => x > 20).length, n: intervals.length },
                render: { median: q(post, 0.5), p95: q(post, 0.95), max: q(post, 1), n: post.length },
                trace,
            });
        }
    }
    return out;
}

const browser = await engine.launch({ headless: true });
const version = browser.version();
const rows = [];
try {
    const cells = engineName === "chromium" ? [[390, null], [1440, null], [390, 4]] : [[390, null], [1440, null]];
    for (const [w, throttle] of cells) {
        for (let round = 0; round < 3; round++) {
            const order = round % 2 ? ["rules", "none"] : ["none", "rules"];
            for (const variant of order) {
                const r = await cell(browser, w, variant, throttle);
                rows.push(r);
                console.log(`${engineName} ${w} x${throttle ?? 1} ${variant} round ${round}: ${r.morphs.length} morphs, will-change ${JSON.stringify(r.willChange)}`);
            }
        }
    }
} finally {
    await browser.close();
    const summary = summarise(rows);
    for (const s of summary) {
        console.log(
            `${engineName} ${s.w} x${s.throttle} ${s.variant}: ${s.morphs} morphs, ${s.framesPerMorph} frames, ${s.msPerMorph} ms; ` +
                `interval median ${s.interval.median} p95 ${s.interval.p95} max ${s.interval.max} over 20 ms ${s.interval.over20}/${s.interval.n}; ` +
                `render median ${s.render.median} p95 ${s.render.p95} max ${s.render.max}` +
                (Object.keys(s.trace).length ? `; trace per morph ${Object.entries(s.trace).map(([k, t]) => `${k} ${t.msPerMorph}`).join(", ")}` : ""),
        );
    }
    writeFileSync(outPath, JSON.stringify({ engine: engineName, version, summary, rows }));
}
