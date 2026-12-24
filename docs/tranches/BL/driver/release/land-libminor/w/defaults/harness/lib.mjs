// One browser a run, one context a cell, both closed in a finally; a static server on a free port.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
export const F = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults";
const require = createRequire(F + "/trees/w/package.json"); const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
export async function serve(dir) {
    const srv = http.createServer((q, r) => { let p = path.join(dir, decodeURIComponent(q.url.split("?")[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(dir, "index.html"); r.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); });
    await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
    return { url: `http://127.0.0.1:${srv.address().port}`, close: () => new Promise((ok) => { srv.closeAllConnections?.(); srv.close(ok); }) };
}
export async function run(engine, dir, work) {
    const srv = await serve(dir); let b;
    try { b = await pw[engine].launch(); await work(b, srv.url); } finally { await b?.close().catch(() => {}); await srv.close(); }
}
export async function cell(b, url, { scene, theme = "light", width = 1440, reduced = false, touch = false, dir = "", height = 900 }, body) {
    const ctx = await b.newContext({ viewport: { width, height }, reducedMotion: reduced ? "reduce" : "no-preference", colorScheme: theme, hasTouch: touch });
    try {
        const p = await ctx.newPage(); const errors = []; p.on("pageerror", (e) => errors.push(String(e.message).slice(0, 160)));
        await p.goto(`${url}/?s=${scene}&theme=${theme}${dir ? `&dir=${dir}` : ""}`); await p.waitForFunction(() => window.__ready, null, { timeout: 20000 });
        await p.evaluate(PAGE); await p.waitForTimeout(250);
        const out = await body(p); if (errors.length) out.errors = errors; return out;
    } finally { await ctx.close(); }
}
// Helpers in the page: a colour as sRGB, oklch chroma, contrast, a film of one element.
const PAGE = `(() => {
  const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d', { willReadFrequently: true });
  window.srgb = (v) => { x.clearRect(0,0,1,1); x.fillStyle = '#000'; x.fillStyle = v; x.fillRect(0,0,1,1); const d = x.getImageData(0,0,1,1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  window.over = (t, g) => [0,1,2].map((i) => t[i] * t[3] + g[i] * (1 - t[3]));
  const lin = (u) => { u /= 255; return u <= 0.04045 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4; };
  window.lum = (p) => 0.2126 * lin(p[0]) + 0.7152 * lin(p[1]) + 0.0722 * lin(p[2]);
  window.ratio = (a, b) => { const [h, l] = [lum(a), lum(b)].sort((m, n) => n - m); return +((h + 0.05) / (l + 0.05)).toFixed(2); };
  window.lab = (p) => { const [r,g,b] = p.slice(0,3).map(lin); const l = Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b), m = Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b), s = Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b); return [0.2104542553*l+0.793617785*m-0.0040720468*s, 1.9779984951*l-2.428592205*m+0.4505937099*s, 0.0259040371*l+0.7827717662*m-0.808675766*s]; };
  window.chroma = (p) => { const q = lab(p); return +Math.hypot(q[1], q[2]).toFixed(4); };
  window.dE = (a, b) => { const p = lab(a), q = lab(b); return +Math.hypot(p[0]-q[0], p[1]-q[1], p[2]-q[2]).toFixed(4); };
  window.film = (get, ms, start) => new Promise((ok) => { const out = []; let t0; const step = (t) => { t0 ??= t; const v = get(); if (v) out.push({ t: Math.round(t - t0), ...v }); if (t - t0 < ms) requestAnimationFrame(step); else ok(out); }; start?.(); requestAnimationFrame(step); });
  window.box = (el) => { const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }; };
})()`;
// The colour most of a box paints, from a screenshot, decoded in the page.
export async function painted(p, loc, inset = 3) {
    const b = typeof loc === "string" ? await p.locator(loc).first().boundingBox() : loc;
    const png = (await p.screenshot({ clip: { x: b.x + inset, y: b.y + inset, width: Math.max(1, b.width - 2 * inset), height: Math.max(1, b.height - 2 * inset) } })).toString("base64");
    return p.evaluate(async (d) => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const px = x.getImageData(0, 0, c.width, c.height).data; const n = new Map(); for (let k = 0; k < px.length; k += 4) { const q = (px[k] << 16) | (px[k + 1] << 8) | px[k + 2]; n.set(q, (n.get(q) ?? 0) + 1); } const top = [...n].sort((a, b) => b[1] - a[1])[0][0]; return [top >> 16, (top >> 8) & 255, top & 255]; }, png);
}

const pixels = async (p, clip) => (await p.screenshot(clip ? { clip } : {})).toString("base64");
// How far a plate's edge stands from the page in oklab: on each side, the line (averaged along 24 px of the edge) that stands furthest, from 4 px outside to 2 px in. Each side is [distance, contrast]; `least` and `ratio` are the weakest side's.
export async function edge(p, b, page) {
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2, V = p.viewportSize(), S = { left: { x: b.x - 4, y: cy - 12, width: 6, height: 24 }, right: { x: b.x + b.width - 2, y: cy - 12, width: 6, height: 24 }, bottom: { x: cx - 12, y: b.y + b.height - 2, width: 24, height: 6 } }, out = {};
    for (const [k, c] of Object.entries(S)) { if (c.x < 0 || c.y < 0 || c.x + c.width > V.width || c.y + c.height > V.height) continue;
        out[k] = await p.evaluate(async ([d, across, page]) => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const px = x.getImageData(0, 0, c.width, c.height).data; const n = across ? c.width : c.height, m = across ? c.height : c.width; let top = [0, 1]; for (let a = 0; a < n; a++) { const s = [0, 0, 0]; for (let q = 0; q < m; q++) { const o = (across ? q * c.width + a : a * c.width + q) * 4; for (let j = 0; j < 3; j++) s[j] += px[o + j]; } const k = s.map((v) => v / m), d = dE(k, page); if (d > top[0]) top = [d, ratio(k, page)]; } return top; }, [await pixels(p, c), k !== "bottom", page]); }
    const all = Object.values(out); return { ...out, least: Math.min(...all.map((v) => v[0])), ratio: Math.min(...all.map((v) => v[1])) };
}
// The box that pure red paints on the page, or null.
export async function reds(p) {
    return p.evaluate(async (d) => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const px = x.getImageData(0, 0, c.width, c.height).data; let a = 1e9, b = 1e9, e = -1, f = -1; for (let y = 0; y < c.height; y++) for (let q = 0; q < c.width; q++) { const k = (y * c.width + q) * 4; if (px[k] > 200 && px[k + 1] < 70 && px[k + 2] < 70) { a = Math.min(a, q); b = Math.min(b, y); e = Math.max(e, q); f = Math.max(f, y); } } return e < 0 ? null : { x: a, y: b, w: e - a + 1, h: f - b + 1 }; }, await pixels(p));
}
