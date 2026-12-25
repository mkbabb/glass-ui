// row184x.mjs: MEASURE-15 part M, row184m.mjs with 200 and 250 ms added, while the glass's end closes (RU-462). row184m.mjs <port> <out-dir> <log.json> [--engine chromium|webkit]: MEASURE-13 part M, the 184 px route's strip on the
// one build: m12/row128.mjs with one change, and nothing else. row128 froze the page at the first tick where a moving
// seat's fill crossed a leaving seat's glyph, and found none on this build; here the page is frozen at fixed times after
// the route's press (30, 60, 90, 120, 160 and 400 ms; the first tick at or after each), one context a time, fine pointer
// at 1440, and the dock is cropped whole, so the strip shows the route as it paints. Any crossing found on the way is
// still read as row128 reads it. row128's header follows.
// row128.mjs <port> <out-dir> <log.json> [--engine chromium|webkit] [--cell fine|coarse]: MEASURE-12 part H.5, the
// resume (RU-277 as amended M1): the 184 px route's overlap row (row 128 in the eleventh's first rows, row 142 in part
// M's: a moving seat's fading hover fill over the leaving seat's glyph), cropped in both engines, and the step that
// fill makes on the glyph's own pixels. A screenshot cannot be taken inside a frame, so the page is FROZEN at the row:
// an init script takes requestAnimationFrame (callbacks queue and are not run once the page is frozen) and a
// ResizeObserver tick per frame (the sampler's `ro` hook: it runs after the frame's layout, the state that paints);
// from the route's click, on the first tick where a seat that paints a fill (its background's alpha over 0) overlaps
// another seat's glyph by 8 px or more on the run's axis, the page pauses every animation (`getAnimations`) and holds
// rAF, so the next paint and every screenshot after show that tick. The scenario is p10-seatset184's: opened by a
// hover, the pointer left to (8, 120) with the hover fill fading, the route pressed. Two shots of the frozen state: as
// it paints, and with the moving seat's fill cleared (its paused hover transition cancelled and `background: none` on
// that seat, layout unchanged: a paused transition outranks even an !important declaration). Per pixel of
// the overlapped glyph's box inside the overlap: the two colours' contrast (WCAG ratio), the largest and the median,
// and the share of the glyph's ink pixels (those that differ from the cleared shot's local ground by over 24 of 765) it
// changes by over 12 of 765. Crops of the two shots (device scale 2) go to <out-dir>. With no overlap
// by 1500 ms after the click the page freezes at the route + 50 ms (part M's Chromium row 142) and the log says so.
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, outDir, logFile] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const cellArg = a.includes("--cell") ? a[a.indexOf("--cell") + 1] : "fine";
mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const FREEZE = () => {
    const raf0 = window.requestAnimationFrame.bind(window);
    const held = [];
    window.__frozen = false;
    window.requestAnimationFrame = (cb) => { if (window.__frozen) { held.push(cb); return 0; } return raf0(cb); };
    window.__arm = (sel, fallbackMs) => {
        const t0 = performance.now();
        const probe = document.createElement("div"); probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none"; document.body.appendChild(probe);
        let flip = 0, done = false;
        const alphaOf = (c) => { const m = c.match(/\/\s*([\d.]+)\s*\)|rgba\([^)]*,\s*([\d.]+)\)/); return m ? +(m[1] ?? m[2]) : c === "transparent" || c === "rgba(0, 0, 0, 0)" ? 0 : 1; };
        const read = () => {
            const d = document.querySelector(sel);
            const seats = [...d.querySelectorAll(".dock-layer--full [data-glass-dock-seat], .dock-layers > [data-dock-leaving] [data-glass-dock-seat], .dock-layers > [data-dock-leaving][data-glass-dock-seat]")];
            const rows = seats.map((s, i) => { const r = s.getBoundingClientRect(); const g = s.querySelector("svg, .dock-word"); const gr = g?.getBoundingClientRect(); const cs = getComputedStyle(s); let op = 1; for (let n = s; n && n !== document.documentElement; n = n.parentElement) op *= +getComputedStyle(n).opacity; return { i, s, x0: r.left, x1: r.right, y0: r.top, y1: r.bottom, a: alphaOf(cs.backgroundColor), bg: cs.backgroundColor, op, leaving: !!s.closest("[data-dock-leaving]"), g: gr ? [gr.left, gr.top, gr.right, gr.bottom] : null }; });
            let best = null;
            for (const f of rows) if (f.a > 0 && f.op > 0.02) for (const o of rows) if (o !== f && o.g) { const ov = Math.min(f.x1, o.g[2]) - Math.max(f.x0, o.g[0]); if (ov >= 8 && (!best || ov > best.ov)) best = { ov, f, o }; }
            return { rows, best };
        };
        return new Promise((res) => {
            const ro = new ResizeObserver(() => {
                if (done) return;
                const t = performance.now() - t0;
                const { rows, best } = read();
                if (best || t >= fallbackMs) {
                    done = true; ro.disconnect();
                    window.__frozen = true;
                    for (const an of document.getAnimations()) an.pause();
                    const f = best?.f, o = best?.o;
                    if (f) f.s.setAttribute("data-r128-fill", ""); if (o) o.s.setAttribute("data-r128-glyph", "");
                    res({ t: +t.toFixed(1), found: !!best, overlap: best ? +best.ov.toFixed(2) : null, fill: f ? { i: f.i, box: [f.x0, f.y0, f.x1, f.y1], bg: f.bg, alpha: f.a, op: +f.op.toFixed(3), leaving: f.leaving } : null, glyph: o ? { i: o.i, box: o.g, op: +o.op.toFixed(3), leaving: o.leaving } : null, seats: rows.map((r) => ({ i: r.i, x0: +r.x0.toFixed(2), x1: +r.x1.toFixed(2), a: r.a, op: +r.op.toFixed(3), leaving: r.leaving })) });
                }
            });
            ro.observe(probe);
            const tick = () => { if (done) return; probe.style.width = (flip ^= 1) ? "2px" : "1px"; raf0(tick); };
            raf0(tick);
        });
    };
};
const READ = async ([a64, b64, gbox, fbox, dpr]) => {
    const img = async (b) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: "image/png" })); const cv = new OffscreenCanvas(bm.width, bm.height); const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height); };
    const A = await img(a64), B = await img(b64);
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const Lm = (q) => 0.2126 * lin(q[0]) + 0.7152 * lin(q[1]) + 0.0722 * lin(q[2]);
    const CR = (u, v) => { const x = Lm(u), y = Lm(v); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const px = (I, x, y) => { const i = (y * I.width + x) * 4; return [I.data[i], I.data[i + 1], I.data[i + 2]]; };
    // the glyph's box inside the overlap with the fill's box (both in CSS px, the shot is the full viewport)
    const x0 = Math.max(gbox[0], fbox[0]), x1 = Math.min(gbox[2], fbox[2]), y0 = Math.max(gbox[1], fbox[1]), y1 = Math.min(gbox[3], fbox[3]);
    const crs = []; let ink = 0, inkChanged = 0;
    // the cleared shot's local ground: the commonest colour of the glyph box's edge ring
    const ring = new Map();
    for (let y = Math.floor(gbox[1] * dpr); y < Math.ceil(gbox[3] * dpr); y++) for (const x of [Math.floor(gbox[0] * dpr), Math.ceil(gbox[2] * dpr) - 1]) { const q = px(B, x, y); const k = q.join(","); ring.set(k, (ring.get(k) ?? 0) + 1); }
    const ground = [...ring.entries()].sort((u, v) => v[1] - u[1])[0]?.[0].split(",").map(Number) ?? [255, 255, 255];
    for (let y = Math.ceil(y0 * dpr); y < Math.floor(y1 * dpr); y++) for (let x = Math.ceil(x0 * dpr); x < Math.floor(x1 * dpr); x++) {
        const pa = px(A, x, y), pb = px(B, x, y);
        const isInk = Math.abs(pb[0] - ground[0]) + Math.abs(pb[1] - ground[1]) + Math.abs(pb[2] - ground[2]) > 24;
        if (!isInk) continue;
        ink++; crs.push(CR(pa, pb));
        if (Math.abs(pa[0] - pb[0]) + Math.abs(pa[1] - pb[1]) + Math.abs(pa[2] - pb[2]) > 12) inkChanged++;
    }
    crs.sort((u, v) => u - v);
    return { region: [x0, y0, x1, y1].map((v) => +v.toFixed(2)), ground, inkPixels: ink, changedShare: ink ? +(inkChanged / ink).toFixed(3) : null, crMax: crs.length ? +crs.at(-1).toFixed(4) : null, crMedian: crs.length ? +crs[crs.length >> 1].toFixed(4) : null };
};
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
const out = { engine, cell: cellArg, takes: [] };
try {
    const coarse = cellArg === "coarse";
    for (const take of [30, 60, 90, 120, 160, 200, 250, 400]) {
        const dpr = 2;
        const c = await b.newContext({ viewport: coarse ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: dpr, colorScheme: "light", ...(coarse ? { hasTouch: true, ...(engine === "chromium" ? { isMobile: true } : {}) } : {}) });
        await c.addInitScript(FREEZE);
        try {
            const p = await c.newPage();
            const SEL = "[data-testid=w-seatset184]";
            await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-seatset184`); await p.waitForSelector(SEL, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await sleep(600);
            await p.mouse.move(8, 8);
            const bx = await p.locator(SEL).boundingBox();
            if (coarse) await p.touchscreen.tap(bx.x + 12, bx.y + bx.height / 2); else await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 6 });
            await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded") && !document.querySelector(s).hasAttribute("data-morphing"), SEL, { timeout: 5000 }).catch(() => {});
            await sleep(500);
            await p.mouse.move(8, 120);
            const armed = p.evaluate(([s, ms]) => window.__arm(s, ms), [SEL, take]);
            await p.evaluate(() => document.querySelector("[data-testid=w-seatset184-route]").click());
            const fr = await armed;
            await sleep(250);
            const full = (await p.screenshot({ type: "png" })).toString("base64");
            const stem = `${outDir}/row184m.${engine}.${cellArg}.${take}`;
            const dbox = await p.locator(SEL).boundingBox();
            await p.screenshot({ path: `${stem}.dock.png`, clip: { x: Math.max(0, dbox.x - 16), y: Math.max(0, dbox.y - 16), width: dbox.width + 32, height: dbox.height + 32 } });
            const crop = fr.found ? { x: Math.max(0, Math.min(fr.fill.box[0], fr.glyph.box[0]) - 16), y: Math.max(0, fr.fill.box[1] - 12), width: Math.abs(Math.max(fr.fill.box[2], fr.glyph.box[2]) - Math.min(fr.fill.box[0], fr.glyph.box[0])) + 32, height: fr.fill.box[3] - fr.fill.box[1] + 24 } : null;
            if (crop) await p.screenshot({ path: `${stem}.painted.png`, clip: crop });
            let reading = null;
            if (fr.found) {
                await p.evaluate(() => { const f = document.querySelector("[data-r128-fill]"); for (const an of f.getAnimations()) an.cancel(); f.style.setProperty("transition", "none", "important"); f.style.setProperty("background", "none", "important"); f.style.setProperty("background-color", "transparent", "important"); });
                await sleep(150);
                const cleared = (await p.screenshot({ type: "png" })).toString("base64");
                await p.screenshot({ path: `${stem}.cleared.png`, clip: crop });
                reading = await p.evaluate(READ, [full, cleared, fr.glyph.box, fr.fill.box, dpr]);
            }
            out.takes.push({ take, frozen: fr, reading, crop: crop ? `${stem}.{painted,cleared}.png` : null, dock: `${stem}.dock.png` });
            console.log(`row128 ${engine} ${cellArg} take ${take}: frozen ${fr.t} ms after the route${fr.found ? ` at an overlap of ${fr.overlap} px: seat ${fr.fill.i}'s fill ${fr.fill.bg} (alpha ${fr.fill.alpha}, opacity ${fr.fill.op}${fr.fill.leaving ? ", leaving" : ""}) over seat ${fr.glyph.i}'s glyph (opacity ${fr.glyph.op}${fr.glyph.leaving ? ", leaving" : ""})` : " with no fill over a glyph (the fallback time)"}${reading ? `; on the glyph's ${reading.inkPixels} ink pixels in the overlap the fill's step is ${reading.crMedian}:1 median, ${reading.crMax}:1 largest; it changes ${(reading.changedShare * 100).toFixed(1)} % of them by over 12 of 765` : ""}`);
        } finally { await c.close(); }
    }
} finally { await b.close(); writeFileSync(logFile, JSON.stringify(out, null, 1)); }
