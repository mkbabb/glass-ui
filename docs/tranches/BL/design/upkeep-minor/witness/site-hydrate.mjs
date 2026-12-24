// Real prerendered sites, built on two packages, hydrated in a browser: which server nodes
// stay, what the root's inline style reads each frame, and which transitions start.
// site-hydrate.mjs <folder> <url,url> [--eng chromium|webkit]; nothing leaves 127.0.0.1.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { arg, launch, sleep } from "./lib.mjs";
const dir = path.resolve(process.argv[2]), urls = process.argv[3].split(",");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".json": "application/json", ".wasm": "application/wasm" };
const s = http.createServer((q, r) => { const p = decodeURIComponent(new URL(q.url, "http://x").pathname); let f = path.join(dir, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = [path.join(f, "index.html"), f.replace(/\/$/, "") + ".html"].find((x) => fs.existsSync(x)); if (!f) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(f)] ?? "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => s.listen(0, "127.0.0.1", r)); const W = `http://127.0.0.1:${s.address().port}`; const b = await launch();
try { for (const url of urls) for (const [cs, w, rm] of [["dark", 1440, "no-preference"], ["dark", 390, "reduce"], ["light", 1440, "no-preference"]]) {
    const c = await b.newContext({ viewport: { width: w, height: w < 600 ? 844 : 1000 }, colorScheme: cs, reducedMotion: rm, serviceWorkers: "block", hasTouch: w < 600 }); 
    try {
        await c.route("**/*", (r) => (r.request().url().startsWith(W) && r.request().method() === "GET" ? r.continue() : r.abort()));
        const p = await c.newPage(); const said = []; p.on("pageerror", (e) => said.push(String(e).slice(0, 140))); p.on("console", (m) => /ydrat|\[Vue/i.test(m.text()) && said.push(m.text().slice(0, 140)));
        await p.addInitScript(() => { window.__l = []; window.__a = new Set(); window.__gone = []; let marked = 0;
            const f = () => { const a = document.getElementById("app"); if (a && !marked && document.readyState !== "loading") { marked = 1; window.__first = [...a.querySelectorAll("*")]; }
                if (marked) { const live = window.__first.filter((e) => e.isConnected).length; const st = document.documentElement.getAttribute("style") ?? ""; const k = live + "|" + st.length + "|" + st.replace(/\s+/g, " ").slice(0, 700); if (window.__l.at(-1)?.[1] !== k) { window.__l.push([Math.round(performance.now()), k]); if (window.__l.length > 1) window.__gone = window.__first.filter((e) => !e.isConnected && (!e.parentElement || e.parentElement.isConnected || !window.__first.includes(e.parentElement))).map((e) => e.tagName + "." + String(e.className?.baseVal ?? e.className).slice(0, 50)).slice(0, 8); } }
                requestAnimationFrame(f); }; requestAnimationFrame(f); });
        await p.goto(W + url, { waitUntil: "load" }); await sleep(4000);
        const r = await p.evaluate(() => ({ n: window.__first?.length, live: window.__first?.filter((e) => e.isConnected).length, frames: window.__l.map(([t, k]) => [t, k.split("|").slice(0, 2).join("|")]), gone: window.__gone, styles: [...new Set(window.__l.map((x) => x[1].split("|").slice(2).join("|")))].slice(0, 6) }));
        console.log(JSON.stringify({ url, cs, w, rm, server: r.n, kept: r.live, frames: r.frames.slice(0, 10), gone: r.gone, said: [...new Set(said)].slice(0, 3) })); if (arg("styles")) r.styles.forEach((x) => console.log("   style", x));
        if (arg("shot")) await p.screenshot({ path: `${arg("shot")}-${cs}-${w}.png` });
    } finally { await c.close(); }
} } finally { await b.close(); s.close(); s.closeAllConnections?.(); }
