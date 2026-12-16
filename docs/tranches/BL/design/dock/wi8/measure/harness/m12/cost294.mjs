// cost294.mjs <log.json> <label=port,...> [--takes 6]: MEASURE-12 part H.4, the resume (RU-294 as amended R4): the
// unchanged writes' cost on G-11's GPU lane. Chromium's headless shell on the GPU (--use-angle=metal --enable-gpu
// --ignore-gpu-blocklist; the renderer string is read from a fresh WebGL context and recorded), --cpu-cores 0 on the
// guard. The w-pill fold as the `writes` cell drives it (opened by a hover, folded by a press outside), on two builds of
// the measure page: the tip (28 of 93 style writes on this fold write the value already there) and `ru294-skip` (the
// carrier skips a write of --dock-expand-t or --dock-morph-t equal to its last). The takes alternate between the
// builds (A B A B ...), each in a fresh context. Per take, a devtools.timeline trace from the press to 1000 ms after
// it: style recalculation (UpdateLayoutTree, ScheduleStyleRecalculation) by count and summed time, Layout by count and
// time, and the frame time (the page's animation-frame intervals over the same window: median, 90th, largest). Printed:
// each build's medians over its takes and the difference. If the two do not differ beyond the takes' own spread, the
// skip and the `writes` cell are struck and item 90 is closed as read (R4).
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [logFile, labels] = a;
const TAKES = a.includes("--takes") ? +a[a.indexOf("--takes") + 1] : 6;
const PORTS = Object.fromEntries(labels.split(",").map((kv) => kv.split("=")));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const med = (v) => { const s = [...v].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const q90 = (v) => { const s = [...v].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length * 0.9)] : null; };
const out = { takes: [] };
const b = await pw.chromium.launch({ headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
try {
    {
        const c = await b.newContext(); const p = await c.newPage();
        out.renderer = await p.evaluate(() => { const cv = document.createElement("canvas"); const gl = cv.getContext("webgl"); if (!gl) return "no webgl"; const x = gl.getExtension("WEBGL_debug_renderer_info"); return x ? `${gl.getParameter(x.UNMASKED_VENDOR_WEBGL)} | ${gl.getParameter(x.UNMASKED_RENDERER_WEBGL)}` : gl.getParameter(gl.RENDERER); });
        await c.close();
        console.log(`renderer: ${out.renderer}`);
    }
    for (let k = 0; k < TAKES; k++) for (const [label, port] of Object.entries(PORTS)) {
        const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-pill`); await p.waitForSelector("[data-testid=w-pill]", { timeout: 30000 }); await p.evaluate(() => document.fonts.ready);
            await p.mouse.move(4, 890); await sleep(800);
            const bx = await p.locator("[data-testid=w-pill]").boundingBox();
            await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 3 });
            await p.waitForFunction(() => document.querySelector("[data-testid=w-pill]").classList.contains("expanded"), null, { timeout: 6000 }).catch(() => {});
            await sleep(900);
            await b.startTracing(p, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline"] });
            const frames = p.evaluate(() => new Promise((res) => { const ts = []; const t0 = performance.now(); const tick = (t) => { ts.push(t); if (performance.now() - t0 < 1000) requestAnimationFrame(tick); else res(ts); }; requestAnimationFrame(tick); }));
            await sleep(10);
            await p.mouse.click(4, 890);
            const ts = await frames;
            const ev = (JSON.parse((await b.stopTracing()).toString()).traceEvents ?? []).filter((e) => e.ph === "X" || e.ph === "B");
            const sum = (names) => { const xs = ev.filter((e) => names.includes(e.name) && e.ph === "X"); return { n: xs.length, ms: +(xs.reduce((s, e) => s + (e.dur ?? 0), 0) / 1000).toFixed(2) }; };
            const iv = ts.slice(1).map((t, i) => t - ts[i]);
            const folded = await p.evaluate(() => document.querySelector("[data-testid=w-pill]").classList.contains("collapsed"));
            const rec = { label, take: k + 1, folded, style: sum(["UpdateLayoutTree"]), schedule: sum(["ScheduleStyleRecalculation"]), layout: sum(["Layout"]), paint: sum(["Paint"]), frames: iv.length, frameMed: +med(iv).toFixed(2), frame90: +q90(iv).toFixed(2), frameMax: +Math.max(...iv).toFixed(2) };
            out.takes.push(rec);
            console.log(`cost294 ${label} take ${k + 1}${folded ? "" : " (NOT FOLDED)"}: style recalc ${rec.style.n} (${rec.style.ms} ms), layout ${rec.layout.n} (${rec.layout.ms} ms), paint ${rec.paint.n} (${rec.paint.ms} ms); ${rec.frames} frames, interval median ${rec.frameMed} ms, 90th ${rec.frame90}, largest ${rec.frameMax}`);
        } finally { await c.close(); }
    }
} finally {
    await b.close();
    out.summary = Object.fromEntries(Object.keys(PORTS).map((l) => { const t = out.takes.filter((x) => x.label === l); const pick = (f) => t.map(f); return [l, { styleN: med(pick((x) => x.style.n)), styleMs: med(pick((x) => x.style.ms)), styleMsRange: [Math.min(...pick((x) => x.style.ms)), Math.max(...pick((x) => x.style.ms))], layoutMs: med(pick((x) => x.layout.ms)), frameMed: med(pick((x) => x.frameMed)), frame90: med(pick((x) => x.frame90)), frameMax: med(pick((x) => x.frameMax)) }]; }));
    console.log(JSON.stringify(out.summary));
    writeFileSync(logFile, JSON.stringify(out, null, 1));
}
