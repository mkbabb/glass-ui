// witness.mjs --url http://127.0.0.1:<port> --engine chromium|webkit --out <file.json>
// The specular row's live witness on the page at ?sp=1 (harness/app/Page.vue), on four
// grounds (dark and light, busy and plain), at 2x. One browser per run; one context per
// ground, closed in a finally.
//   hover   hover minus rest, mean luma of the plate face with the glyph or label out:
//           the dock seat, the glass icon button, the primary Button
//   frames  computed values on every frame, hover in and out: the Buttons and the seat
//           (background-color), the Slider fill (background-color), the spectrum thumb
//           (box-shadow), the Select trigger and the toggle tile (background-color and
//           background-image), the selected seat's ::before (opacity)
//   state   ::before content and opacity at rest, hovered and pressed: the selected seat,
//           the on Switch, the selected Card, the plain seat, the icon button, the thumb
//   card    a hovered Card's and a bare pane's top band against rest (mean relative
//           luminance), and the pixels that change in their central 100 x 100
//   pointer inline --mouse-x after 20 moves over a seat; the armed pane still lights
// Run under the guard: guarded [--exclusive webkit] --timeout 20 -- node witness.mjs ...
// [--grounds dark-busy,...] [--only hover|frames|state|card|pointer]
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const base = flag("--url");
const engine = flag("--engine", "chromium");
const out = flag("--out");
const only = flag("--only", "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ALL = [["dark", "busy"], ["dark", "plain"], ["light", "busy"], ["light", "plain"]];
// `--grounds dark-busy,light-plain` reads a subset (one per call keeps a WebKit run short).
const pick = flag("--grounds", "");
const GROUNDS = pick ? ALL.filter(([m, g]) => pick.split(",").includes(`${m}-${g}`)) : ALL;

// ── colour → premultiplied OKLab, so frames in different notations compare ──
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function srgbToOklab(r, g, b) {
    const [R, G, B] = [lin(r), lin(g), lin(b)];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
const num = (t, scale = 1) => (t === "none" ? 0 : t.endsWith("%") ? parseFloat(t) / 100 * scale : parseFloat(t));
function colourVec(fn, body) {
    const [main, alphaPart] = body.split("/");
    const p = main.trim().replace(/,/g, " ").split(/\s+/).filter(Boolean);
    let a = alphaPart !== undefined ? num(alphaPart.trim()) : (p.length === 4 ? num(p[3]) : 1);
    let L, A, B;
    if (fn === "rgb" || fn === "rgba") [L, A, B] = srgbToOklab(num(p[0], 255) / 255, num(p[1], 255) / 255, num(p[2], 255) / 255);
    else if (fn === "color") {
        if (p[0] !== "srgb") return null;
        [L, A, B] = srgbToOklab(num(p[1]), num(p[2]), num(p[3]));
        a = alphaPart !== undefined ? num(alphaPart.trim()) : 1;
    } else if (fn === "oklab") [L, A, B] = [num(p[0]), num(p[1], 0.4), num(p[2], 0.4)];
    else if (fn === "oklch") {
        const C = num(p[1], 0.4); const h = (num(p[2]) * Math.PI) / 180;
        [L, A, B] = [num(p[0]), C * Math.cos(h), C * Math.sin(h)];
    } else return null;
    return [L * a, A * a, B * a, a];
}
// A computed value as a vector: each colour function becomes its 4 premultiplied
// OKLab numbers, every other number (px, plain) stays as it is. "none" is empty.
function vec(str) {
    if (!str || str === "none") return [];
    const v = [];
    const re = /(rgba?|color|oklab|oklch)\(([^()]*)\)|(-?[\d.]+(?:e-?\d+)?)(px|%)?/g;
    let m;
    while ((m = re.exec(str))) {
        if (m[1]) { const c = colourVec(m[1], m[2]); if (c) v.push(...c); }
        else v.push(parseFloat(m[3]));
    }
    return v;
}
const dist = (a, b) => {
    const n = Math.max(a.length, b.length); let s = 0;
    for (let i = 0; i < n; i++) s += ((a[i] ?? 0) - (b[i] ?? 0)) ** 2;
    return Math.sqrt(s);
};
// The largest share of the whole change any one frame carries, and how many frames moved.
// Headless rAF runs faster than a display, so the series is also resampled on a 60 Hz
// clock (linear between samples) from the first frame that moved: `largest60` is the
// share of the change one 16.7 ms display frame carries, and `ms` the change's length.
function steps(series, times) {
    const vs = series.map(vec);
    const total = dist(vs[0], vs[vs.length - 1]);
    const base = { first: series[0], last: series[series.length - 1] };
    if (total < 1e-9) return { change: 0, frames: 0, largest: 0, largest60: 0, ms: 0, ...base };
    let largest = 0; let frames = 0; let t0 = null; let t1 = null;
    const prog = vs.map((v) => dist(v, vs[0]) / total);
    for (let i = 1; i < vs.length; i++) {
        const d = dist(vs[i], vs[i - 1]) / total;
        if (d > 1e-6) { frames += 1; if (t0 === null) t0 = times[i - 1]; t1 = times[i]; }
        largest = Math.max(largest, d);
    }
    const at = (t) => {
        if (t <= times[0]) return prog[0];
        for (let i = 1; i < times.length; i++) if (t <= times[i]) {
            const f = (t - times[i - 1]) / (times[i] - times[i - 1] || 1);
            return prog[i - 1] + f * (prog[i] - prog[i - 1]);
        }
        return prog[prog.length - 1];
    };
    let largest60 = 0;
    for (let t = t0; t < t1 + 16.7; t += 16.667) largest60 = Math.max(largest60, Math.abs(at(t + 16.667) - at(t)));
    return { change: +total.toFixed(5), frames, largest: +largest.toFixed(3), largest60: +largest60.toFixed(3), ms: +(t1 - t0).toFixed(1), ...base };
}

// ── pixels ──
const decode = (buf) => PNG.sync.read(buf);
const luma = (d, i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
const relY = (d, i) => 0.2126 * lin(d[i] / 255) + 0.7152 * lin(d[i + 1] / 255) + 0.0722 * lin(d[i + 2] / 255);

async function shot(page, box) {
    return decode(await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height }, animations: "allow" }));
}

// Mean luma over the face: inside the rounded box (inset), outside the glyph box (grown).
function faceMean(img, geo, dpr) {
    const { face, r, hole } = geo; let sum = 0; let n = 0;
    for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
        const cx = x / dpr + geo.box.x; const cy = y / dpr + geo.box.y;
        if (cx < face.x || cx > face.x + face.w || cy < face.y || cy > face.y + face.h) continue;
        const rx = Math.min(r, face.w / 2); const ry = Math.min(r, face.h / 2);
        const qx = Math.max(face.x + rx - cx, cx - (face.x + face.w - rx), 0);
        const qy = Math.max(face.y + ry - cy, cy - (face.y + face.h - ry), 0);
        if ((qx / rx) ** 2 + (qy / ry) ** 2 > 1) continue;
        if (hole && cx > hole.x && cx < hole.x + hole.w && cy > hole.y && cy < hole.y + hole.h) continue;
        sum += luma(img.data, (y * img.width + x) * 4); n += 1;
    }
    return { mean: sum / n, n };
}

async function geometry(page, w, inset) {
    return page.evaluate(([w, inset]) => {
        const el = document.querySelector(`[data-w="${w}"]`);
        const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        const clip = cs.backgroundClip === "content-box";
        const pl = clip ? parseFloat(cs.paddingLeft) : 0; const pt = clip ? parseFloat(cs.paddingTop) : 0;
        const pr = clip ? parseFloat(cs.paddingRight) : 0; const pb = clip ? parseFloat(cs.paddingBottom) : 0;
        const face = { x: b.x + pl + inset, y: b.y + pt + inset, w: b.width - pl - pr - 2 * inset, h: b.height - pt - pb - 2 * inset };
        const rad = cs.borderTopLeftRadius;
        const r = rad.endsWith("%") ? (parseFloat(rad) / 100) * face.w : parseFloat(rad);
        const glyph = el.querySelector("svg") ?? el.querySelector("span, .button__label") ?? null;
        let hole = null;
        if (glyph) { const g = glyph.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 }; }
        else {
            const range = document.createRange(); range.selectNodeContents(el);
            const g = range.getBoundingClientRect(); hole = { x: g.x - 3, y: g.y - 3, w: g.width + 6, h: g.height + 6 };
        }
        return { box: { x: b.x, y: b.y, width: b.width, height: b.height }, face, r: Math.max(0, r - inset), hole };
    }, [w, inset]);
}

const centre = async (page, w, fx = 0.5, fy = 0.5) => {
    const b = await page.locator(`[data-w="${w}"]`).first().boundingBox();
    return [b.x + b.width * fx, b.y + b.height * fy];
};
const away = async (page) => { await page.mouse.move(2, 2); };

async function hoverStep(page, w, dpr) {
    await away(page); await sleep(700);
    const geo = await geometry(page, w, 2);
    const rest = faceMean(await shot(page, geo.box), geo, dpr);
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(700);
    const hov = faceMean(await shot(page, geo.box), geo, dpr);
    await away(page); await sleep(700);
    return { rest: +rest.mean.toFixed(2), hover: +hov.mean.toFixed(2), delta: +(hov.mean - rest.mean).toFixed(2), px: rest.n };
}

// Record a computed property on every frame while the pointer enters, then leaves.
async function frames(page, w, sel, props, pseudo = null, fx = 0.5, fy = 0.5, n = 45) {
    await away(page); await sleep(700);
    const [x, y] = await centre(page, w, fx, fy);
    const rec = (count) => page.evaluate(([w, sel, props, pseudo, count]) => new Promise((done) => {
        const host = document.querySelector(`[data-w="${w}"]`);
        const el = sel ? host.querySelector(sel) ?? host.closest(sel) : host;
        const rows = []; let k = 0;
        const tick = () => {
            const cs = getComputedStyle(el, pseudo);
            rows.push([performance.now(), ...props.map((p) => cs.getPropertyValue(p))]);
            if (++k < count) requestAnimationFrame(tick); else done(rows);
        };
        requestAnimationFrame(tick);
    }), [w, sel, props, pseudo, count]);
    const inP = rec(n); await sleep(20); await page.mouse.move(x, y); const inRows = await inP;
    await sleep(400);
    const outP = rec(n); await sleep(20); await away(page); const outRows = await outP;
    await sleep(400);
    const res = {};
    props.forEach((p, i) => {
        res[p] = { in: steps(inRows.map((r) => r[i + 1]), inRows.map((r) => r[0])), out: steps(outRows.map((r) => r[i + 1]), outRows.map((r) => r[0])) };
    });
    return res;
}

async function pseudoState(page, w) {
    const read = () => page.evaluate((w) => {
        const el = document.querySelector(`[data-w="${w}"]`);
        const target = el.matches("[role=slider]") ? el : el.querySelector("[role=slider]") ?? el;
        const cs = getComputedStyle(target, "::before");
        return { content: cs.content, opacity: cs.opacity, image: cs.backgroundImage.slice(0, 48), display: cs.display };
    }, w);
    await away(page); await sleep(700);
    const rest = await read();
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(700);
    const hover = await read();
    await page.mouse.down(); await sleep(500);
    const press = await read();
    await away(page); await sleep(100); await page.mouse.up(); await sleep(700);
    const after = await read();
    return { rest, hover, press, after };
}

async function cardBand(page, w, dpr) {
    await away(page); await sleep(700);
    const box = await page.locator(`[data-w="${w}"]`).first().boundingBox();
    const measure = (img) => {
        let s = 0; let n = 0;
        const x0 = Math.round(3 * dpr); const x1 = img.width - Math.round(3 * dpr);
        const y0 = Math.round(3 * dpr); const y1 = Math.round(img.height / 2);
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { s += relY(img.data, (y * img.width + x) * 4); n += 1; }
        return s / n;
    };
    const centralDiff = (a, b) => {
        let c = 0; const cx = a.width / 2; const cy = a.height / 2; const h = 50 * dpr;
        for (let y = Math.round(cy - h); y < cy + h; y++) for (let x = Math.round(cx - h); x < cx + h; x++) {
            const i = (y * a.width + x) * 4;
            if (Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]) > 0) c += 1;
        }
        return c;
    };
    const restImg = await shot(page, box);
    const [x, y] = await centre(page, w);
    await page.mouse.move(x, y); await sleep(800);
    const hovImg = await shot(page, box);
    await away(page); await sleep(700);
    const r = measure(restImg); const h = measure(hovImg);
    return { restY: +r.toFixed(5), hoverY: +h.toFixed(5), ratio: +(h / r - 1).toFixed(4), centralChanged: centralDiff(restImg, hovImg) };
}

async function pointer(page) {
    const [x, y] = await centre(page, "seat");
    for (let i = 0; i < 20; i++) await page.mouse.move(x - 6 + (i % 5) * 3, y - 6 + Math.floor(i / 5) * 3);
    const seatStyle = await page.evaluate(() => document.querySelector('[data-w="seat"]').getAttribute("style") ?? "");
    await away(page); await sleep(500);
    const [ax, ay] = await centre(page, "armed", 0.3, 0.3);
    await page.mouse.move(ax, ay); await sleep(700);
    const armed = await page.evaluate(() => {
        const el = document.querySelector('[data-w="armed"]');
        const cs = getComputedStyle(el, "::before");
        return { style: el.getAttribute("style") ?? "", opacity: cs.opacity, image: cs.backgroundImage.slice(0, 60) };
    });
    await away(page); await sleep(500);
    return { seatStyle, armed };
}

const report = { engine, base, grounds: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    report.version = browser.version();
    for (const [m, g] of GROUNDS) {
        const key = `${m}-${g}`;
        const ctx = await browser.newContext({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2, colorScheme: m });
        try {
            const page = await ctx.newPage();
            await page.goto(`${base}/?sp=1&m=${m}&g=${g}`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__spReady === true || !!window.__spError, null, { timeout: 30000 });
            const err = await page.evaluate(() => window.__spError ?? null);
            if (err) throw new Error(err);
            await sleep(600);
            const dpr = 2;
            const r = {};
            if (!only || only === "hover") {
                r.hover = {};
                for (const w of ["seat", "icon", "primary"]) r.hover[w] = await hoverStep(page, w, dpr);
            }
            if (!only || only === "frames") {
                r.frames = {
                    icon: await frames(page, "icon", null, ["background-color"]),
                    primary: await frames(page, "primary", null, ["background-color"]),
                    seat: await frames(page, "seat", null, ["background-color"]),
                    stateLight: await frames(page, "seat-selected", null, ["opacity"], "::before"),
                    sliderFill: await frames(page, "slider", ".slider-range", ["background-color"], null, 0.85, 0.5),
                    spectrumThumb: await frames(page, "spectrum", ".slider-thumb", ["box-shadow"], null, 0.85, 0.5),
                    select: await frames(page, "select", null, ["background-color", "background-image"]),
                    tile: await frames(page, "tile", null, ["background-color", "background-image"]),
                };
            }
            if (!only || only === "state") {
                r.state = {};
                for (const w of ["seat-selected", "switch", "card-selected", "seat", "icon"]) r.state[w] = await pseudoState(page, w);
                r.state.thumb = await page.evaluate(() => {
                    const t = document.querySelector('[data-w="slider"] .slider-thumb');
                    const cs = getComputedStyle(t, "::before");
                    return { content: cs.content, opacity: cs.opacity };
                });
            }
            if (!only || only === "card") {
                r.card = {};
                for (const w of ["card", "card-atlas", "card-ha", "pane"]) r.card[w] = await cardBand(page, w, dpr);
            }
            if (!only || only === "pointer") r.pointer = await pointer(page);
            report.grounds[key] = r;
            console.log(key, "done");
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(report, null, 1));
console.log("wrote", out);
