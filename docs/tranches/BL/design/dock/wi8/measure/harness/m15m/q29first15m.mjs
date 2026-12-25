// q29first15m.mjs <port> <out-dir> [--engine chromium|webkit] [--w 1440]: MEASURE-15 part M, question 29's first frames
// (RU-412 as amended R13-11, M13-1; RU-416). The bare row (`w-atlas`: a title, a legend and the dock at the row's end) on
// this build, light and dark: the open by a hover and the fold by a press outside, each frozen at its 1st, 2nd, 3rd and
// 4th painted frame from the first frame in which the plate's box differs from its rest (> 0.05 px), one context a frame.
// The freeze is m13m/row184m.mjs's: an init script holds requestAnimationFrame and pauses every animation in a
// ResizeObserver tick that runs after the frame's layout (the state that paints); the row is then cropped. Each frame's
// record: its phase, its index, its time after the act, the plate's box and the legend's, and the step of each plate edge
// from the frame before (the per-frame reading for the record and question 29's sentence, never the frame's label).
// Chromium carries the flags (m14/gpu.cjs) and m14/blur14.mjs's figure is taken in the frozen frame after the shot.
// One browser, a context per frame, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
import { blurFigure, rendererOf } from "../m15/blur15.mjs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, out] = a;
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const engine = val("--engine", "chromium"); const W = +val("--w", "1440");
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const D = "[data-testid=w-atlas]", ROW = "[data-testid=w-atlas-row]", LEG = "[data-testid=w-atlas-legend]";
const FREEZE = () => {
    const raf0 = window.requestAnimationFrame.bind(window); const held = [];
    window.__frozen = false;
    window.requestAnimationFrame = (cb) => { if (window.__frozen) { held.push(cb); return 0; } return raf0(cb); };
    window.__arm = (sel, legSel, k, fallbackMs) => {
        const t0 = performance.now(); const d = document.querySelector(sel); const pl = d.querySelector(":scope > .dock-plate") ?? d;
        const box = () => { const r = pl.getBoundingClientRect(); const l = document.querySelector(legSel).getBoundingClientRect(); return { plate: [r.left, r.right, r.top, r.bottom].map((v) => +v.toFixed(2)), legend: [l.left, l.right].map((v) => +v.toFixed(2)) }; };
        const rest = box(); const frames = []; let moving = 0, done = false;
        const probe = document.createElement("div"); probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none"; document.body.appendChild(probe); let flip = 0;
        return new Promise((res) => {
            const ro = new ResizeObserver(() => {
                if (done) return;
                const t = performance.now() - t0; const b = box();
                const moved = moving || b.plate.some((v, i) => Math.abs(v - rest.plate[i]) > 0.05);
                if (moved) { moving++; frames.push({ t: +t.toFixed(1), ...b }); }
                if (moving >= k || t >= fallbackMs) {
                    done = true; ro.disconnect(); window.__frozen = true;
                    for (const an of document.getAnimations()) an.pause();
                    res({ rest, frames, reached: moving >= k });
                }
            });
            ro.observe(probe);
            const tick = () => { if (done) return; probe.style.width = (flip ^= 1) ? "2px" : "1px"; raf0(tick); };
            raf0(tick);
        });
    };
};
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const outj = { engine, renderer: rendererOf(b, engine), w: W, frames: [] };
try {
    for (const scheme of ["light", "dark"]) for (const phase of ["open", "fold"]) for (const k of [1, 2, 3, 4]) {
        const c = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
        await c.addInitScript(FREEZE);
        try {
            const p = await c.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-atlas${scheme === "dark" ? "&scheme=dark" : ""}`);
            await p.waitForSelector(D, { timeout: 30000 });
            if (scheme === "dark") await p.evaluate(() => document.documentElement.classList.add("dark"));
            await p.evaluate(() => document.fonts.ready); await sleep(1500);
            await p.mouse.move(2, 880); await sleep(400);
            const face = await p.locator(`${D} .dock-layer--summary`).first().boundingBox();
            const cx = face.x + face.width / 2, cy = face.y + face.height / 2;
            if (phase === "fold") {
                await p.mouse.move(face.x - 8, cy); await p.mouse.move(cx, cy, { steps: 3 });
                await p.waitForFunction((s) => { const e = document.querySelector(s); return e.classList.contains("expanded") && !e.hasAttribute("data-morphing"); }, D, { timeout: 5000 }).catch(() => {});
                await sleep(700);
            }
            const armed = p.evaluate(([s, l, kk]) => window.__arm(s, l, kk, 3000), [D, LEG, k]);
            if (phase === "open") { await p.mouse.move(face.x - 8, cy); await p.mouse.move(cx, cy, { steps: 3 }); }
            else await p.mouse.click(700, 880);
            const fr = await armed;
            await sleep(200);
            const r = await p.locator(ROW).boundingBox();
            const file = `${out}/q29first.${engine}.${scheme}.${phase}.${k}.png`;
            await p.screenshot({ path: file, clip: { x: Math.max(0, r.x - 16), y: Math.max(0, r.y - 16), width: r.width + 32, height: r.height + 32 } });
            const bf = await blurFigure(p, { sel: D }).catch((e) => ({ figure: null, ok: false, why: String(e).slice(0, 80) }));
            const last = fr.frames.at(-1), prev = fr.frames.at(-2) ?? { plate: fr.rest.plate, legend: fr.rest.legend };
            const step = last ? [Math.abs(last.plate[0] - prev.plate[0]), Math.abs(last.plate[1] - prev.plate[1])].map((v) => +v.toFixed(2)) : null;
            const legendMove = last ? +Math.max(Math.abs(last.legend[0] - fr.rest.legend[0]), Math.abs(last.legend[1] - fr.rest.legend[1])).toFixed(2) : null;
            outj.frames.push({ scheme, phase, k, file, reached: fr.reached, t: last?.t ?? null, plate: last?.plate ?? null, rest: fr.rest.plate, step, legendMove, frames: fr.frames, blur: bf.figure, blurOk: engine === "chromium" ? bf.ok : null, renderer: outj.renderer });
            console.log(scheme, phase, k, fr.reached ? `t ${last.t} ms plate ${last.plate.slice(0, 2)} step ${step} legend ${legendMove}` : "NOT REACHED", "blur", bf.figure);
        } finally { await c.close(); }
    }
} finally {
    await b.close();
    writeFileSync(`${out}/q29first.${engine}.json`, JSON.stringify(outj, null, 1));
}
