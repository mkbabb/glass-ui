// Each rendered page hydrated: no mismatch, warning, page error or Vue error.
// --build <name> --eng chromium|webkit [--pages main|all]
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { arg, build, eng, launch, sleep } from "../lib.mjs";
const out = path.resolve(import.meta.dirname, "../../trees/ssr-" + build), set = arg("pages", "all"), only = arg("only", "");
const T = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png" };
const s = http.createServer((q, r) => { const p = decodeURIComponent(new URL(q.url, "http://x").pathname); let f = path.join(out, "client", p); if (!path.extname(p)) f = path.join(out, "pages", p === "/" ? "index.html" : p + ".html"); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(f)] ?? "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => s.listen(0, "127.0.0.1", r)); const W = `http://127.0.0.1:${s.address().port}`;
const list = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, `../../readings/ssr-render-${build}.json`))).rows.filter((r) => !r.error).map((r) => r.url);
const pages = list.filter((u) => (set === "all" || u.split("/").length < 3) && new RegExp(only || ".").test(u));
// Vue's word that a lazy part was updated before its chunk came: its server markup is thrown away and it
// is drawn anew. A fault of the page, counted beside the others.
const LAZY = /Skipping lazy hydration/; let lazy = 0;
const ENVS = [["light-fine", 1440, { colorScheme: "light" }], ["dark-fine-reduce", 1440, { colorScheme: "dark", reducedMotion: "reduce" }], ["light-coarse", 390, { colorScheme: "light", hasTouch: true, isMobile: true }], ["dark-coarse", 390, { colorScheme: "dark", hasTouch: true, isMobile: true }]];
const diff = (t) => { const a = /on server: ([^\n]*)/.exec(t)?.[1], b = /on client: ([^\n]*)/.exec(t)?.[1]; const at = [.../\bat (<\w+)/g[Symbol.matchAll](t)].slice(0, 5).map((m) => m[1]).join(" "); if (a == null || b == null) return t.slice(0, 700); let i = 0; while (i < a.length && a[i] === b[i]) i++; return `${t.split("\n")[0].slice(0, 70)} in ${at}: server …${a.slice(Math.max(0, i - 50), i + 60)} client …${b.slice(Math.max(0, i - 50), i + 60)}`; };
const browser = await launch(); const rows = []; const seen = new Map();
try { for (const [env, w, o] of ENVS) {
    for (const url of pages) {
        const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 1000 }, reducedMotion: "no-preference", ...o }); let bad = [];
        try {
            const page = await ctx.newPage(); page.on("pageerror", (e) => bad.push("pageerror " + String(e).slice(0, 200)));
            page.on("console", (m) => { const t = m.text(); if (LAZY.test(t)) { lazy++; bad.push("a lazy part drawn anew: " + t.slice(0, 160)); } else if (/\[vue|ydrat/i.test(t)) bad.push(diff(t)); });
            await page.goto(W + url, { waitUntil: "load" }); await page.waitForFunction(() => document.documentElement.dataset.mounted, null, { timeout: 15000 }); await sleep(450);
            // The theme switch says what the page shows: Vue never warns of an aria attribute.
            const pressed = await page.evaluate(() => [...document.querySelectorAll('[aria-label="Dark mode"]')].map((e) => e.getAttribute("aria-pressed")));
            for (const v of new Set(pressed)) if (v !== String(o.colorScheme === "dark")) bad.push(`the theme switch says pressed=${v} on a ${o.colorScheme} page`);
        } catch (e) { bad.push("harness " + String(e).split("\n")[0]); } finally { await ctx.close().catch(() => {}); }
        bad = [...new Set(bad)]; rows.push({ env, url, bad });
        for (const b of bad) { const k = b.replace(/\d+/g, "N").slice(0, 600); if (!seen.has(k)) seen.set(k, []); seen.get(k).push(env + " " + url); }
    }
} } finally { await browser.close().catch(() => {}); s.close(); s.closeAllConnections?.(); }
const bad = rows.filter((r) => r.bad.length).length;
fs.writeFileSync(path.resolve(import.meta.dirname, `../../readings/ssr-hydrate-${build}-${eng}${only ? "-part" : ""}.json`), JSON.stringify({ at: new Date().toString(), build, eng, version: browser.version(), lazy, rows, kinds: [...seen].map(([k, v]) => ({ k, n: v.length, at: v.slice(0, 6) })) }, null, 1));
console.log(`${rows.length - bad}/${rows.length} hydrate clean ${build} ${eng}, ${lazy} lazy parts drawn anew`); process.exit(bad ? 1 : 0);
