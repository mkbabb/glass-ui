// What every reading here shares: a browser, a dock page of the arm with its switches set, the dock.
import { createRequire } from "node:module";
export const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
export const ENGINE = process.env.ENGINE ?? "chromium"; 
// Each reading serves the build itself, on a port of its own, and stops it. DIST names another build.
import { createServer } from "node:http"; import { readFile, stat } from "node:fs/promises"; import { extname, join } from "node:path";
const DIST = process.env.DIST ?? new URL("../trees/arm/demo-dist", import.meta.url).pathname; const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };
let PORT = 0; const server = createServer(async (q, s) => { let f = join(DIST, decodeURIComponent(new URL(q.url, "http://x").pathname)); try { if (!(await stat(f)).isFile()) throw 0; } catch { f = join(DIST, "index.html"); } s.writeHead(200, { "content-type": T[extname(f)] ?? "application/octet-stream" }); s.end(await readFile(f)); });

export const OUT = new URL("../", import.meta.url).pathname;
// GPU=1: Chromium's headless shell on Metal, not the software renderer.
export async function withBrowser(fn) { await new Promise((r) => server.listen(0, "127.0.0.1", r)); PORT = server.address().port; const b = await pw[ENGINE].launch(ENGINE === "chromium" && process.env.GPU ? { args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] } : {}); try { return await fn(b); } finally { await b.close(); server.close(); server.closeAllConnections(); } }
export async function withPage(b, page, { width = 1440, height = 844, scheme = "light", reduce = false, scale = 2, arms = {}, q = "" } = {}, fn) {
  const c = await b.newContext({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme: scheme, reducedMotion: reduce ? "reduce" : "no-preference", ...(width < 500 ? { hasTouch: true, ...(ENGINE === "chromium" ? { isMobile: true } : {}) } : {}) });
  try {
    const p = await c.newPage(); p.setDefaultTimeout(8000); const errs = []; p.on("pageerror", (e) => errs.push(String(e).slice(0, 300))); p.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 300)));
    await p.goto(`http://localhost:${PORT}${page.startsWith("/") ? page : `/dock/${page}`}?${new URLSearchParams(arms)}${q}`, { waitUntil: "load", timeout: 40000 });
    const d = p.locator(page.startsWith("/") ? (page === "/navigation/tabs" ? "main .segmented-tabs" : "main") : "main .glass-dock").first(); await d.waitFor({ timeout: 20000 }); await d.scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
    return await fn(p, d, errs);
  } finally { await c.close(); }
}
export const box = async (d) => d.evaluate((e) => { const q = e.getBoundingClientRect(); return { x: q.x, y: q.y, width: q.width, height: q.height }; });
export async function crop(p, d, path, pad = 16) { const q = await box(d); const v = p.viewportSize(); const x = Math.max(0, q.x - pad), y = Math.max(0, q.y - pad); return p.screenshot({ path, clip: { x, y, width: Math.min(q.width + 2 * pad, v.width - x), height: Math.min(q.height + 2 * pad, v.height - y) } }); }
