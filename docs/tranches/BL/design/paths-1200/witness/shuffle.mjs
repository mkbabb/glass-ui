// Each demo page against itself with its stylesheets in the opposite order.
// node shuffle.mjs [--dir <dist-demo>] [--tag cure] [--env light,dark,forced] [--only re] [--eng e]
import fs from "node:fs"; import { arg, eng, F, launch, only, PROBE, save, serve, SETTLE, sleep } from "./lib.mjs";
const dir = arg("dir", F + "/trees/t/dist-demo"), tag = arg("tag", "cure"); const pages = JSON.parse(fs.readFileSync(F + "/../upkeep-minor/readings/ssr-render-cure.json")).rows.map((r) => r.url).filter((u) => new RegExp(only || ".").test(u));
const ENV = { light: [1440, { colorScheme: "light" }], dark: [1440, { colorScheme: "dark" }], "phone-dark": [390, { colorScheme: "dark", hasTouch: true, isMobile: true }], forced: [1440, { forcedColors: "active" }], contrast: [1440, { contrast: "more" }] };
const s = await serve(dir), browser = await launch(), rows = [], kinds = new Map();
const REVERSE = async () => { const l = [...document.querySelectorAll('link[rel="stylesheet"], style')].filter((e) => e.sheet); const before = document.styleSheets.length; for (const e of [...l].reverse()) { const c = e.cloneNode(true); const done = e.tagName === "LINK" ? new Promise((r) => { c.onload = c.onerror = r; }) : null; document.head.append(c); await done; } for (const e of l) e.remove(); return [before, document.styleSheets.length]; };
try { for (const env of arg("env", "light,dark,forced").split(",")) for (const url of pages) { const [w, o] = ENV[env]; const ctx = await browser.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: "reduce", ...o }); const out = [];
    try { const p = await ctx.newPage(); await p.goto(s.url + url, { waitUntil: "load" }); await p.evaluate(() => document.fonts.ready); await sleep(700);
        const trig = p.locator("main [aria-haspopup]").first(); if (await trig.count()) { await trig.click({ timeout: 800 }).catch(() => {}); await sleep(500); }
        await p.evaluate(SETTLE); await p.evaluate(PROBE); await p.evaluate(() => { const n = [...document.querySelectorAll("body, body *")].filter((e) => !e.closest("svg *, canvas, script, style, [data-parity-skip]")).length; window.__a = window.__p.hashes(); window.__full = Array.from({ length: n }, (_, i) => window.__p.full(i)); });
        const c = await p.evaluate(REVERSE); await sleep(250); await p.evaluate(SETTLE); await sleep(80);
        const d = await p.evaluate(() => { const b = window.__p.hashes(); const r = []; if (b.length !== window.__a.length) return [["page", { n: [window.__a.length, b.length] }]]; b.forEach((x, i) => { if (x[1] === window.__a[i][1] || r.length > 40) return; const m = window.__full[i], n = window.__p.full(i), q = {}; for (const k in m) if (m[k] !== n[k]) q[k] = [m[k], n[k]]; if (Object.keys(q).length) r.push([x[0], q]); }); return r; });
        out.push(...d); rows.push({ env, url, sheets: c, diffs: d.length });
    } catch (e) { rows.push({ env, url, diffs: 1 }); out.push(["harness", { e: String(e).split("\n")[0] }]); } finally { await ctx.close().catch(() => {}); }
    for (const [n, q] of out) { const k = n + " " + JSON.stringify(q).slice(0, 500); (kinds.get(k) ?? kinds.set(k, []).get(k)).push(env + " " + url); }
} } finally { await browser.close().catch(() => {}); s.close(); }
const same = rows.filter((r) => !r.diffs).length; save(`shuffle-${tag}-${eng}`, { dir, same, of: rows.length, rows, kinds: [...kinds].map(([k, v]) => ({ k, n: v.length, at: v.slice(0, 5) })) });
console.log(`${same}/${rows.length} pages hold with their sheets reversed (${tag})`); for (const [k, v] of [...kinds].sort((a, b) => b[1].length - a[1].length).slice(0, 40)) console.log(v.length, v[0], k.slice(0, 420)); process.exit(same === rows.length ? 0 : 1);
