// band11.mjs <port> <tag> [--css file] [--grounds field,flat]: MEASURE-11 part H4, the second resume (RU-201 as amended:
// "the fill is read on the band between the glyph's ink hull and the disc's edge less 1 px, its area in px² printed beside
// the ratio; judged (current 1.2 against the dock, hover 1.1) where the band is 150 px² or more, and printed below that").
// Canvas tools (`?c=dock-comp&page=canvas-tools`), open at 1440, fine, both schemes, Chromium (the witness's engine), at
// device scale 2. Four states, one current seat each (Grid and Draw are toggles, both on at load): Grid current (Draw
// pressed off), Draw current (Grid pressed off), Layers hovered beside the current Grid, the pencil (Draw) hovered with
// both off. For each seat read: a shot, and its twin with the seat's glyph hidden (`visibility: hidden`, layout kept);
// the glyph's ink is every pixel of the seat's box where the two differ; its hull is the convex hull of that ink; the disc
// is the seat's inscribed circle less 1 px; the band is the disc outside the hull. The fill is the band's modal colour in
// the twin, the dock's is the modal colour of a ring 3 to 5 px outside the seat in the twin, and the ratio is their WCAG
// contrast. `--css` injects a stylesheet (the cure's form as a candidate: the icon seat's safe inset out). The tip carries
// the inset (`glass-capsule.css:127`, `density.css:96`, `:162`), the plant's state (the ring 0 px).
// One browser, a context per cell, closed in finally. Log: logs/m11-band-<tag>.chromium.json.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const a = process.argv.slice(2);
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const [port, tag] = a;
const CSS = val("--css", null) ? readFileSync(val("--css"), "utf8") : "";
const GROUNDS = val("--grounds", "field,flat").split(",");
const DPR = 2;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = { tag, css: CSS, dpr: DPR, cells: [] };
const log = (s) => console.log(s);
const DOCK = "[data-story-stage] .glass-dock";
const BAND = async ({ a64, b64, seat, ring }) => {
    const img = async (b) => { const bm = await createImageBitmap(new Blob([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], { type: "image/png" })); const c = new OffscreenCanvas(bm.width, bm.height); const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height); };
    const A = await img(a64), B = await img(b64);
    const px = (I, x, y) => { const i = (y * I.width + x) * 4; return [I.data[i], I.data[i + 1], I.data[i + 2]]; };
    const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    const L = (p) => 0.2126 * lin(p[0]) + 0.7152 * lin(p[1]) + 0.0722 * lin(p[2]);
    const CR = (p, q) => { const x = L(p), y = L(q); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const modal = (pts) => { const bins = new Map(); for (const [x, y] of pts) { const p = px(B, x, y); const k = (p[0] >> 4) * 256 + (p[1] >> 4) * 16 + (p[2] >> 4); const e = bins.get(k) || [0, 0, 0, 0]; e[0] += p[0]; e[1] += p[1]; e[2] += p[2]; e[3]++; bins.set(k, e); } let best = null; for (const e of bins.values()) if (!best || e[3] > best[3]) best = e; return best ? [best[0] / best[3], best[1] / best[3], best[2] / best[3]].map((v) => +v.toFixed(1)) : null; };
    const [x0, y0, x1, y1] = seat; // device pixels, the seat's box within the shot
    const ink = [];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const p = px(A, x, y), q = px(B, x, y); if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) > 24) ink.push([x, y]); }
    // the convex hull (monotone chain) of the ink
    const pts = [...ink].sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    const cross = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
    const lower = [], upper = [];
    for (const p of pts) { while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), p) <= 0) lower.pop(); lower.push(p); }
    for (const p of [...pts].reverse()) { while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), p) <= 0) upper.pop(); upper.push(p); }
    const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
    const inHull = (x, y) => { if (hull.length < 3) return false; for (let i = 0; i < hull.length; i++) { const p = hull[i], q = hull[(i + 1) % hull.length]; if (cross(p, q, [x, y]) < 0) return false; } return true; };
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.min(x1 - x0, y1 - y0) / 2 - ring; // ring = 1 CSS px in device px
    const band = [];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (dx * dx + dy * dy <= r * r && !inHull(x + 0.5, y + 0.5)) band.push([x, y]); }
    const around = [];
    const o0 = 3 * ring, o1 = 5 * ring;
    for (let y = y0 - o1; y < y1 + o1; y++) for (let x = x0 - o1; x < x1 + o1; x++) { if (x < 0 || y < 0 || x >= B.width || y >= B.height) continue; const inner = x >= x0 - o0 && x < x1 + o0 && y >= y0 - o0 && y < y1 + o0; if (!inner) around.push([x, y]); }
    const fill = modal(band), dock = modal(around);
    return { inkPx: ink.length, hullPts: hull.length, bandPx: band.length, fill, dock, ratio: fill && dock ? +CR(fill, dock).toFixed(3) : null };
};
let browser;
try {
    browser = await chromium.launch({ headless: true });
    for (const ground of GROUNDS) for (const scheme of ["light", "dark"]) for (const state of ["grid-current", "draw-current", "layers-hover", "draw-hover"]) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: DPR, colorScheme: scheme });
        if (CSS) await ctx.addInitScript((css) => { addEventListener("DOMContentLoaded", () => { const st = document.createElement("style"); st.setAttribute("data-band11", ""); st.textContent = css; document.head.appendChild(st); }); }, CSS);
        try {
            const p = await ctx.newPage();
            await p.goto(`http://127.0.0.1:${port}/?c=dock-comp&page=canvas-tools&ground=${ground}${scheme === "dark" ? "&scheme=dark" : ""}`);
            await p.waitForSelector(DOCK, { timeout: 60000 }); await sleep(2000);
            // open by the folded face (owner11's openDock): the folded dock's centre can be its Draw seat, a persistent seat
            // whose hover keeps a folded dock folded (11.1.4) and whose press toggles Draw
            const isOpen = () => p.evaluate((s) => document.querySelector(s).classList.contains("expanded"), DOCK);
            const openFace = async () => {
                for (let k = 0; k < 3 && !(await isOpen()); k++) {
                    await p.waitForFunction((s) => !document.querySelector(s).hasAttribute("data-morphing"), DOCK, { timeout: 3000 }).catch(() => {});
                    await p.mouse.move(700, 450); await sleep(400);
                    const f = await p.locator(`${DOCK} .dock-layer--summary`).first().boundingBox();
                    if (!f || f.width < 2) break;
                    const cx = f.x + f.width / 2, cy = f.y + f.height / 2;
                    if (k < 2) { await p.mouse.move(f.x - 8, cy); await p.mouse.move(cx, cy, { steps: 3 }); } else await p.mouse.click(cx, cy);
                    await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), DOCK, { timeout: 3000 }).catch(() => {});
                    await sleep(700);
                }
            };
            await openFace();
            const db = await p.locator(DOCK).first().boundingBox();
            const on = (s) => p.evaluate(([d, s]) => { const e = document.querySelector(`${d} [aria-label=${s}]`); return e?.getAttribute("aria-pressed") === "true" || e?.hasAttribute("data-active"); }, [DOCK, s]);
            const press = (s) => p.evaluate(([d, s]) => document.querySelector(`${d} [aria-label=${s}]`)?.click(), [DOCK, s]);
            const want = { "grid-current": ["Grid", true, "Draw", false], "draw-current": ["Draw", true, "Grid", false], "layers-hover": ["Grid", true, "Draw", false], "draw-hover": ["Grid", false, "Draw", false] }[state];
            if ((await on(want[0])) !== want[1]) await press(want[0]);
            if ((await on(want[2])) !== want[3]) await press(want[2]);
            await sleep(500);
            // a seat's press can fold the dock: open it again by its face
            await openFace();
            const target = state === "layers-hover" ? "Layers" : state === "draw-hover" ? "Draw" : state === "grid-current" ? "Grid" : "Draw";
            const tb = await p.locator(`${DOCK} [aria-label=${target}]`).first().boundingBox();
            if (!tb) throw new Error(`${target} has no box (the dock open: ${await isOpen()})`);
            if (state.endsWith("hover")) { await p.mouse.move(tb.x + tb.width / 2, tb.y - 30); await p.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2, { steps: 3 }); await sleep(700); }
            else { const pb = await p.locator(`${DOCK} > .dock-plate`).first().boundingBox(); await p.mouse.move(pb.x + 3, pb.y + pb.height / 2, { steps: 3 }); await sleep(500); }
            const pad = 8, clip = { x: Math.max(0, tb.x - pad), y: Math.max(0, tb.y - pad), width: tb.width + 2 * pad, height: tb.height + 2 * pad };
            const cs = await p.evaluate(([d, s]) => { const e = document.querySelector(`${d} [aria-label=${s}]`); const c = getComputedStyle(e); const g = e.querySelector("svg")?.getBoundingClientRect(); return { padding: c.padding, bg: c.backgroundColor, clip: c.backgroundClip, radius: c.borderRadius, glyph: g ? +g.width.toFixed(2) : null, seat: +e.getBoundingClientRect().width.toFixed(2) }; }, [DOCK, target]);
            const a64 = (await p.screenshot({ type: "png", clip })).toString("base64");
            await p.evaluate(([d, s]) => { for (const g of document.querySelectorAll(`${d} [aria-label=${s}] svg`)) g.style.visibility = "hidden"; }, [DOCK, target]);
            await sleep(80);
            const b64 = (await p.screenshot({ type: "png", clip })).toString("base64");
            const seat = [Math.round((tb.x - clip.x) * DPR), Math.round((tb.y - clip.y) * DPR), Math.round((tb.x - clip.x + tb.width) * DPR), Math.round((tb.y - clip.y + tb.height) * DPR)];
            const r = await p.evaluate(BAND, { a64, b64, seat, ring: DPR });
            const area = +(r.bandPx / (DPR * DPR)).toFixed(1);
            const bound = state.endsWith("hover") ? 1.1 : 1.2;
            const judged = area >= 150;
            const ok = !judged || (r.ratio !== null && r.ratio >= bound);
            const cell = { ground, scheme, state, seat: target, ...cs, bandArea: area, ...r, bound, judged, ok };
            out.cells.push(cell);
            log(`band ${ground} ${scheme} ${state}: ${target} (seat ${cs.seat} px, glyph ${cs.glyph} px, padding ${cs.padding}, fill ${cs.bg} clipped to ${cs.clip}); band ${area} px² outside the glyph's hull, fill ${JSON.stringify(r.fill)} against the dock ${JSON.stringify(r.dock)}: ${r.ratio} (bound ${bound}) -> ${judged ? (ok ? "pass" : "FAIL") : "printed (band under 150 px²)"}`);
        } catch (e) { out.cells.push({ ground, scheme, state, error: String(e).slice(0, 200) }); log(`band ${ground} ${scheme} ${state}: ERROR ${String(e).slice(0, 160)}`); }
        finally { await ctx.close(); }
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m11-band-${tag}.chromium.json`, import.meta.url), JSON.stringify(out, null, 1));
