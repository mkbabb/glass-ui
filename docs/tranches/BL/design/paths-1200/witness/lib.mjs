// One browser a run, a context a cell, everything closed in a finally.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
export const HERE = import.meta.dirname; export const F = path.resolve(HERE, "..");
export const require = createRequire(F + "/trees/t/package.json"); const pw = require("playwright");
export const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : process.argv[i + 1]; };
export const eng = arg("eng", "chromium"), only = arg("only", "");
/** `--motion no-preference` draws with motion on, and compares each animation as well. */
export const motion = arg("motion", "reduce"), motionTag = motion === "reduce" ? "" : "-motion";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
/** Serves a built folder; a path with no extension answers its index, or `pages[path]`. */
export async function serve(dir, base = "/") {
    const s = http.createServer((q, r) => { let u = decodeURIComponent(new URL(q.url, "http://x").pathname); if (u.startsWith(base)) u = "/" + u.slice(base.length); let p = path.join(dir, u);
        if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = fs.existsSync(path.join(p, "index.html")) ? path.join(p, "index.html") : path.extname(p) ? p : fs.existsSync(p + ".html") ? p + ".html" : path.join(dir, "index.html");
        if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(p)] ?? "application/octet-stream", ...(p.endsWith(".woff2") ? { "cache-control": "max-age=3600" } : {}) }); fs.createReadStream(p).pipe(r); });
    await new Promise((r) => s.listen(0, "127.0.0.1", r)); return { url: `http://127.0.0.1:${s.address().port}`, close: () => { s.close(); s.closeAllConnections?.(); } };
}
export const launch = () => pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {});
export const save = (name, o) => fs.writeFileSync(`${F}/readings/${name}.json`, JSON.stringify({ at: new Date().toString(), ...o }, null, 1));
/** In the page: every element's computed style, with ::before and ::after, hashed; and one element's in full. */
export const PROBE = (moving) => {
    const skip = moving ? /^(perspective-origin|transform-origin|-webkit-locale)/ : /^(perspective-origin|transform-origin|animation|transition-behavior|-webkit-locale)/;
    const under = (root) => [...root.querySelectorAll(root === document ? "body, body *" : "*")].flatMap((e) => (e.shadowRoot ? [e, ...under(e.shadowRoot)] : [e])); const all = () => under(document).filter((e) => !e.closest("svg *, canvas, script, style, link, [data-parity-skip]"));
    const props = [...getComputedStyle(document.body)].filter((p) => !p.startsWith("--") && !skip.test(p));
    const read = (e, ps) => { const c = getComputedStyle(e, ps); return ps && c.content === "none" ? null : c; };
    const hash = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h; };
    const val = (c, p) => (p === "animation-name" ? c.getPropertyValue(p).replace(/-[0-9a-f]{8}\b/g, "") : p === "font-family" ? c.getPropertyValue(p).replace(/"Plus Jakarta Sans Fallback[^"]*", /g, "").replace(/, (system-ui|Arial)(?=, sans-serif)/g, "") : c.getPropertyValue(p).replace(/127\.0\.0\.1:\d+/g, ""));
    const name = (e) => `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}.${String(e.getAttribute("class") ?? "").trim().split(/\s+/).slice(0, 6).join(".")}`;
    window.__p = { hashes: () => all().map((e) => [name(e), [null, "::before", "::after"].map((ps) => { const c = read(e, ps); return c ? hash(props.map((p) => val(c, p)).join("|")) : 0; }).join(",")]),
        full: (i) => { const e = all()[i]; const o = {}; for (const ps of [null, "::before", "::after"]) { const c = read(e, ps); if (c) for (const p of props) o[(ps ?? "") + p] = val(c, p); } return o; } };
};
export const SETTLE = () => { const under = (r) => [r, ...[...r.querySelectorAll("*")].flatMap((e) => (e.shadowRoot ? under(e.shadowRoot) : []))]; for (const a of new Set(under(document).flatMap((r) => r.getAnimations()))) { try { const t = a.effect?.getComputedTiming(); if (t && Number.isFinite(t.endTime)) a.finish(); else { a.pause(); a.currentTime = 0; } } catch {} } };
/** Compares two pages element by element; returns [{at, props: {p: [a, b]}}]. */
export async function compare(a, b, limit = 40) {
    for (const p of [a, b]) { await p.evaluate(SETTLE); await p.evaluate(PROBE, motion !== "reduce"); }
    const [x, y] = await Promise.all([a, b].map((p) => p.evaluate(() => window.__p.hashes()))); const out = [];
    if (x.length !== y.length) out.push({ at: "page", props: { elements: [x.length, y.length] } });
    for (let i = 0; i < Math.min(x.length, y.length) && out.length < limit; i++) { if (x[i][0].split(".")[0].replace(/v-\d+(-\d+)*/g, "") !== y[i][0].split(".")[0].replace(/v-\d+(-\d+)*/g, "")) { out.push({ at: x[i][0], props: { name: [x[i][0], y[i][0]] } }); break; } if (x[i][1] === y[i][1]) continue;
        const [m, n] = await Promise.all([a, b].map((p) => p.evaluate((k) => window.__p.full(k), i))); const d = {}; for (const k of new Set([...Object.keys(m), ...Object.keys(n)])) if (m[k] !== n[k]) d[k] = [m[k], n[k]]; if (Object.keys(d).length) out.push({ at: x[i][0], props: d }); }
    return { n: x.length, out };
}
