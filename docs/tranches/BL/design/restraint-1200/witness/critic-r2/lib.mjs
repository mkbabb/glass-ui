import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
export const HERE = path.dirname(new URL(import.meta.url).pathname);
const NM = "/Users/mkbabb/Programming/.glass-release-1140/node_modules";
const { PNG } = createRequire(path.join(NM, "../package.json"))("pngjs");
export const { chromium, webkit } = await import(`${process.env.PW ?? NM}/playwright/index.mjs`);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".png": "image/png", ".webmanifest": "application/json" };
export async function serve(dist) {
    const srv = http.createServer((req, res) => {
        const p = path.join(dist, decodeURIComponent(new URL(req.url, "http://x").pathname));
        const f = fs.existsSync(p) && fs.statSync(p).isFile() ? p : path.join(dist, "index.html");
        res.writeHead(200, { "content-type": types[path.extname(f)] ?? "application/octet-stream" });
        fs.createReadStream(f).pipe(res);
    });
    await new Promise((r) => srv.listen(0, "127.0.0.1", r));
    return { base: `http://127.0.0.1:${srv.address().port}`, close: () => { srv.closeAllConnections?.(); srv.close(); } };
}
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
export const Y = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const ratio = (a, b) => { const [x, y] = [Y(a), Y(b)].sort((m, n) => n - m); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
export const oklab = (c) => { const [R, G, B] = c.map(lin); const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B), m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B), s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
export const lch = (c) => { const [L, a, b] = oklab(c); return { L: +L.toFixed(4), C: +Math.hypot(a, b).toFixed(4), h: +(((Math.atan2(b, a) * 180) / Math.PI + 360) % 360).toFixed(1) }; };
export const dE = (p, q) => { const [a, b] = [oklab(p), oklab(q)]; return +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(4); };
export const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
export const read = (buf) => PNG.sync.read(buf);
export const mean = (img, x, y, w, h) => { const s = [0, 0, 0]; let n = 0; for (let j = Math.round(y); j < Math.round(y + h); j++) for (let i = Math.round(x); i < Math.round(x + w); i++) { const k = (img.width * j + i) << 2; for (let c = 0; c < 3; c++) s[c] += img.data[k + c]; n++; } return s.map((v) => v / n); };
