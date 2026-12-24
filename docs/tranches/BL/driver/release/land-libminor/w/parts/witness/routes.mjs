// The demo's routes: a base of 14px or 20px draws each part as a root of that size does.
// node routes.mjs --build cure [--only /dock]
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
import { arg, boxes, build, eng, out, serve, sleep } from "./lib.mjs";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const pw = createRequire(HERE + "/../trees/tree/package.json")("playwright");
const want = new RegExp(arg("only", ".")); const routes = JSON.parse(fs.readFileSync(HERE + "/routes.json", "utf8")).filter((r) => want.test(r));
const s = await serve(out("demo")); const D = `http://127.0.0.1:${s.address().port}`;
const opts = eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}; // the build the other cells use
const browser = await pw[eng].launch(opts); const rows = [];
try {
    for (const r of routes) for (const w of [390, 1440]) for (const n of [14, 20]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" }); let d;
        try {
            const at = async (css) => { const p = await ctx.newPage(); await p.addInitScript((c) => { const add = () => { const e = document.createElement("style"); e.textContent = c; document.documentElement.append(e); }; document.documentElement ? add() : addEventListener("DOMContentLoaded", add); }, css); await p.goto(D + r, { waitUntil: "load" }); await p.waitForSelector("main h1", { timeout: 15000, state: "attached" }); await sleep(900); const b = await boxes(p); await p.close(); return b; };
            const a = await at(`html{font-size:${n}px !important}`), b = await at(`:root{--ui-base-size:${n}px}`);
            const off = []; a.forEach((x, i) => { const y = b[i]; if (!y || !x.shown) return; const e = Math.max(Math.abs(x.w - y.w), Math.abs(x.h - y.h), Math.abs(x.f - y.f)); if (e > 1) off.push(`${x.k} w ${x.w.toFixed(1)}/${y.w.toFixed(1)} h ${x.h.toFixed(1)}/${y.h.toFixed(1)} f ${x.f}/${y.f}`); });
            d = { n: a.length, m: b.length, off: off.length, first: off.slice(0, 6) };
        } catch (e) { d = { error: String(e).split("\n")[0].slice(0, 200) }; } finally { await ctx.close(); }
        const pass = !d.error && d.off === 0 && d.n === d.m; rows.push({ id: `${r} ${w} ${n}`, pass, d }); console.log(`${pass ? "PASS" : "FAIL"} ${r} ${w} ${n} ${JSON.stringify(d)}`);
    }
} finally { await browser.close(); s.close(); s.closeAllConnections?.(); }
fs.writeFileSync(`${HERE}/../readings/routes-${build}-${eng}${arg("tag", "")}.json`, JSON.stringify({ at: new Date().toString(), version: browser.version(), rows }, null, 1));
console.log(`${rows.filter((r) => r.pass).length}/${rows.length} routes ${build} ${eng}`); process.exit(0);
