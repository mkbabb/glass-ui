// host3.mjs <chromium|webkit> <srcs> [cells]: in trees/c3. The largest one-frame step of the glass and of each ink on show, on an open and a fold.
import path from "node:path"; import fs from "node:fs";
import { chromium, webkit } from "playwright"; import { build } from "vite"; import vue from "@vitejs/plugin-vue"; import tailwindcss from "@tailwindcss/vite";
const T = import.meta.dirname, D = "tests/components/custom/dock"; const [,, eng, srcs, only] = process.argv;
const CELLS = [["title",["open","fold"]],["start",["open","fold"]],["banner",["open","fold"]],["class",["open","fold"]],["mode",["mode","mode"]],["atlas",["open","fold"]]].filter((c) => !only || only.split(",").includes(c[0]));
const b = await (eng === "webkit" ? webkit : chromium).launch();
try { for (const s of srcs.split(",")) {
  const root = s === "tip" ? T : path.join(T, s); if (root !== T) for (const f of ["host3.fixture.ts","dock-host.fixture.css","r-films.vue"]) fs.copyFileSync(path.join(T,D,f), path.join(root,D,f));
  const o = await build({ root, configFile: false, logLevel: "error", plugins: [tailwindcss(), vue()], resolve: { alias: { "@glass": path.join(root, "src") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: path.join(root, D, "host3.fixture.ts"), formats: ["iife"], name: "fixture" } } });
  let js = "", css = ""; for (const x of [o].flat()) for (const f of x.output) f.type === "chunk" ? js += f.code : f.fileName.endsWith(".css") && (css += f.source);
  for (const [form, legs] of CELLS) for (const width of form === "atlas" ? [1440, 390] : [1440]) for (const motion of ["no-preference", "reduce"]) {
    const c = await b.newContext({ reducedMotion: motion, viewport: { width, height: 800 } });
    try { const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message.slice(0,80)));
      await p.setContent(`<html><style>${css}</style><body></body></html>`); await p.addScriptTag({ content: js }); await p.evaluate((f) => window.fixture.mount(f), form); await p.waitForTimeout(500);
      for (const leg of legs) {
        const long = form === "atlas" && leg === "fold";
        const run = p.evaluate(([act, ms]) => new Promise((done) => {
          const dock = document.querySelector(".glass-dock"), plate = dock.querySelector(".dock-plate"), F = [], ch = new MessageChannel(), t0 = performance.now();
          const read = () => { const ink = {}; for (const el of dock.querySelectorAll(".ink, svg")) { const r = el.getBoundingClientRect(); let op = 1; for (let n = el; n && n !== dock; n = n.parentElement) op *= Number(getComputedStyle(n).opacity); const k = el.dataset?.ink ?? el.getAttribute("class"); if (r.width) ink[k] = [r.left, r.top, op]; } const g = plate.getBoundingClientRect(); F.push({ t: performance.now() - t0, open: dock.classList.contains("expanded"), g: [g.left, g.top, g.right, g.bottom], ink }); };
          ch.port1.onmessage = () => { read(); if (F.length === 1 && act) window.act(act); if (performance.now() - t0 > ms) done(F); else requestAnimationFrame(() => ch.port2.postMessage(0)); };
          requestAnimationFrame(() => ch.port2.postMessage(0)); }), [form === "atlas" ? null : leg, long ? 6500 : 1100]);
        if (form === "atlas") { if (leg === "open") { const h = await p.locator(".plate-dock__handle").boundingBox(); await p.mouse.move(h.x + 4, h.y + 4); await p.mouse.move(h.x + 8, h.y + 8); } else await p.mouse.move(4, 700); }
        const fr = await run; let g = [0,0,0], ink = {};
        for (let i = 1; i < fr.length; i++) { const a = fr[i-1], z = fr[i], dt = Math.round(z.t - a.t);
          const d = Math.max(...z.g.map((v, k) => Math.abs(v - a.g[k]))); if (d > g[0]) g = [+d.toFixed(1), dt, Math.round(z.t)];
          for (const k in z.ink) { const q = a.ink[k], w = z.ink[k]; if (!q) continue; const m = Math.max(Math.abs(w[0]-q[0]), Math.abs(w[1]-q[1])), o = Math.min(q[2], w[2]); if (m > 12 && o >= .3 && m > (ink[k]?.[0] ?? 0)) ink[k] = [+m.toFixed(1), +o.toFixed(2), dt]; } }
        const travel = Math.max(...fr.at(-1).g.map((v, k) => Math.abs(v - fr[0].g[k])));
        console.log(s, eng, width, motion === "reduce" ? "RM " : "mot", "|", form, leg, fr[0].open === fr.at(-1).open && form !== "mode" ? "(NO POSTURE CHANGE)" : "", "| glass step", g.join("/"), "of", travel.toFixed(0), "| ink", JSON.stringify(ink), errs.length ? "| ERR " + errs[0] : "");
      }
    } finally { await c.close(); } }
} } finally { await b.close(); }
