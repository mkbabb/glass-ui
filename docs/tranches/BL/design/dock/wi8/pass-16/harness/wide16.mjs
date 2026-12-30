// wide16.mjs: critique-2/probe2.mjs with the cells of a host whose transition covers every property, or the dock's width. Run in a tree
// beside critique-2/crit2.fixture.ts; output readings/logs/r3-wide.chromium.txt.
// probe2.mjs <chromium|webkit> <srcs> : in trees/c2. Largest one-frame move of the glass and of each ink, and of the root's own opacity plus its --glass-level.
import path from "node:path"; import fs from "node:fs";
import { chromium, webkit } from "playwright"; import { build } from "vite"; import vue from "@vitejs/plugin-vue"; import tailwindcss from "@tailwindcss/vite";
const T = import.meta.dirname, D = "tests/components/custom/dock"; const [,, eng, srcs] = process.argv;
const ONLY = process.argv[4]?.split(",");
const CELLS = [
 ["swapdock","seat block","light",".glass-dock{transition:all 600ms linear!important}","all: seat and block"],
 ["swapdock","seat block","light","","none: seat and block"],
 ["swapdock","dim","light",".glass-dock{inline-size:500px;transition:width 600ms linear!important}.glass-dock.dim{inline-size:300px}","width: narrows, seat and block at 200",200,"seat block"],
 ["lift","open","light","#row .glass-dock{transition:all 600ms linear!important;position:fixed;bottom:8px;right:20px}#row .glass-dock.expanded{right:auto;left:50%}","all: corner to centre"],
];
const b = await (eng === "webkit" ? webkit : chromium).launch();
try { for (const s of srcs.split(",")) {
  const root = s === "tip" ? T : path.join(T, s); for (const f of ["crit2.fixture.ts","dock-host.fixture.css"]) { const a = path.join(T,D,f), z = path.join(root,D,f); if (a !== z) { fs.mkdirSync(path.dirname(z),{recursive:true}); fs.copyFileSync(a,z); } }
  const o = await build({ root, configFile: false, logLevel: "error", plugins: [tailwindcss(), vue()], resolve: { alias: { "@glass": path.join(root, "src") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: path.join(root, D, "crit2.fixture.ts"), formats: ["iife"], name: "fixture" } } });
  let js = "", css = ""; for (const x of [o].flat()) for (const f of x.output) f.type === "chunk" ? js += f.code : f.fileName.endsWith(".css") && (css += f.source);
  for (const [form, act, scheme, extra, name, at, then] of CELLS.filter((c) => !ONLY || ONLY.some((o) => c[4].includes(o)))) for (const motion of ["no-preference", "reduce"]) {
    const c = await b.newContext({ reducedMotion: motion, colorScheme: scheme === "dark" ? "dark" : "light", viewport: { width: 1440, height: 800 } });
    try { const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0,80)));
      await p.setContent(`<html class="${scheme}" dir="${scheme === "rtl" ? "rtl" : "ltr"}"><style>${css}</style><style>${extra}</style><body></body></html>`); await p.addScriptTag({ content: js }); await p.evaluate((f) => window.fixture.mount(f), form); await p.waitForTimeout(500);
      const fr = await p.evaluate(([act, at, then]) => new Promise((done) => {
        const dock = document.querySelector(".glass-dock"), plate = dock.querySelector(".dock-plate"), F = [], ch = new MessageChannel(), t0 = performance.now();
        const read = () => { const ink = {}; for (const el of dock.querySelectorAll(".ink")) { const r = el.getBoundingClientRect(); let op = 1; for (let n = el; n && n !== dock; n = n.parentElement) op *= Number(getComputedStyle(n).opacity); if (r.width) ink[el.dataset.ink] = [r.left, r.top, op]; } const g = plate.getBoundingClientRect(); F.push({ t: performance.now() - t0, g: [g.left, g.top, g.right, g.bottom], ro: Number(getComputedStyle(dock).opacity) + Number(getComputedStyle(dock).getPropertyValue("--glass-level") || 0), ink }); };
        ch.port1.onmessage = () => { read(); if (F.length === 1) { window.act(act); if (at) setTimeout(() => window.act(then), at); } if (performance.now() - t0 > 900) done(F); else requestAnimationFrame(() => ch.port2.postMessage(0)); };
        requestAnimationFrame(() => ch.port2.postMessage(0)); }), [act, at, then]);
      let g = [0,0,0], ro = [0,0], ink = {}, fade = {};
      for (let i = 1; i < fr.length; i++) { const a = fr[i-1], z = fr[i], dt = Math.round(z.t - a.t);
        const d = Math.max(...z.g.map((v, k) => Math.abs(v - a.g[k]))); if (d > g[0]) g = [+d.toFixed(1), dt, Math.round(z.t)];
        const r = Math.abs(z.ro - a.ro); if (r > ro[0]) ro = [+r.toFixed(2), dt];
        for (const k in z.ink) { const q = a.ink[k], w = z.ink[k]; if (!q) { if (w[2] > .3) fade[k] = ["appears", +w[2].toFixed(2)]; continue; }
          const m = Math.max(Math.abs(w[0]-q[0]), Math.abs(w[1]-q[1])), o = Math.min(q[2], w[2]); if (m > 12 && o >= .3 && m > (ink[k]?.[0] ?? 0)) ink[k] = [+m.toFixed(1), +o.toFixed(2), dt, Math.round(z.t)];
          const f = Math.abs(w[2]-q[2]); if (f > .35 && f > (fade[k]?.[0] ?? 0)) fade[k] = [+f.toFixed(2), dt, Math.round(z.t)]; } }
      const travel = Math.max(...fr.at(-1).g.map((v, k) => Math.abs(v - fr[0].g[k])));
      const rest = await p.evaluate(() => [...document.querySelectorAll(".glass-dock [style*=translate]")].filter((e) => e.style.translate).length);
      console.log(s, eng, motion === "reduce" ? "RM " : "mot", "|", name, "| glass step", g.join("/"), "of", travel.toFixed(0), "| root op step", ro.join("/"), "| ink", JSON.stringify(ink), "| fade", JSON.stringify(fade), rest ? "| left translate " + rest : "", errs.length ? "| ERR " + errs[0] : "");
    } finally { await c.close(); } }
} } finally { await b.close(); }
