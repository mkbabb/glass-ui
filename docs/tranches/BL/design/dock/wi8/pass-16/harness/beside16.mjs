// beside16.mjs <chromium|webkit> <tip,prev,base> <out.json>: the critic's probe (critique-1/probe.mjs), with a second press of the same
// change 50 or 150 ms in, the largest opacity either side of a step past 0.5 px (`jump`), and the largest one-frame change of opacity. Run in trees/t16.
import { createRequire } from "node:module"; import path from "node:path"; import fs from "node:fs";
import { chromium, webkit } from "playwright"; import { build } from "vite"; import vue from "@vitejs/plugin-vue"; import tailwindcss from "@tailwindcss/vite";
const T = import.meta.dirname, D = "tests/components/custom/dock";
const [,, eng, srcs, out] = process.argv; const res = [];
const b = await (eng === "webkit" ? webkit : chromium).launch();
try { for (const s of srcs.split(",")) {
  const root = s === "tip" ? T : path.join(T, s); if (s !== "tip") { fs.mkdirSync(path.join(root, D), { recursive: true }); for (const f of ["beside16.fixture.ts","dock-host.fixture.css"]) fs.copyFileSync(path.join(T,D,f), path.join(root,D,f)); }
  const o = await build({ root, configFile: false, logLevel: "error", plugins: [tailwindcss(), vue()], resolve: { alias: { "@glass": path.join(root, "src") } }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: path.join(root, D, "beside16.fixture.ts"), formats: ["iife"], name: "fixture" } } });
  let js = "", css = ""; for (const x of [o].flat()) for (const f of x.output) f.type === "chunk" ? js += f.code : f.fileName.endsWith(".css") && (css += f.source);
  for (const motion of ["no-preference", "reduce"]) for (const [form, act, scroll, scheme, again] of [...(process.env.EDGES ? [] : [["faces","swap block",0,"light"],["faces","swap block",0,"dark"]]),["vjs","swap",0,"light"],["vjs","swap",0,"dark"],["vjs","swap block",0,"light"],["vjs","swap",0,"light",50],["vjs","swap",0,"light",150],["vjs","swap",0,"rtl"],["vjsv","swap",0,"light"],["seats","seat",0,"light"],["seats","seat",0,"rtl"],["seats","seat",0,"end"],["vjs","swap",0,"end"],["seats","seat",0,"rtl end"],["vjs","swap",0,"rtl end"],["vjsv","swap",0,"end"]]) {
    const c = await b.newContext({ reducedMotion: motion, colorScheme: scheme === "dark" ? "dark" : "light", viewport: { width: 1440, height: 800 } });
    try { const p = await c.newPage(); await p.setContent(`<html class="${scheme}" dir="${scheme.startsWith("rtl") ? "rtl" : "ltr"}"><style>${css}${scheme.endsWith("end") ? "#row .glass-dock{position:absolute;right:20px}" : ""}${scheme === "end" && form === "vjsv" ? "main{position:fixed;bottom:0;right:0}main>div:last-child{display:none}" : ""}</style><body></body></html>`); await p.addScriptTag({ content: js }); await p.evaluate((f) => window.fixture.mount(f), form); await p.waitForTimeout(500);
      if (scroll) { await p.evaluate((y) => scrollTo(0, y), scroll); await p.waitForTimeout(200); }
      for (const leg of [1, 2]) {
      if (leg === 2 && scroll) { await p.evaluate((y) => scrollTo(0, y), scroll); await p.waitForTimeout(200); }
      const fr = await p.evaluate(([act, again]) => new Promise((done) => {
        const dock = document.querySelector(".glass-dock"), plate = dock.querySelector(".dock-plate"), F = [], ch = new MessageChannel(), t0 = performance.now();
        const read = () => { const ink = {}; for (const el of dock.querySelectorAll(".ink")) { const r = el.getBoundingClientRect(); let op = 1; for (let n = el; n; n = n.parentElement) op *= Number(getComputedStyle(n).opacity); if (r.width) ink[el.dataset.ink] = [r.left, r.top, op]; } const g = plate.getBoundingClientRect(); F.push({ t: performance.now() - t0, g: g.top, gl: g.left, gr: g.right, root: dock.getBoundingClientRect().top, ink }); };
        ch.port1.onmessage = () => { read(); if (F.length === 1) { window.act(act); if (again) setTimeout(() => window.act(act), again); } if (performance.now() - t0 > 700) done(F); else requestAnimationFrame(() => ch.port2.postMessage(0)); };
        requestAnimationFrame(() => ch.port2.postMessage(0)); }), [act, again]);
      // y: each ink's offset from the glass top versus its offset at rest; step: largest one-frame move while >=.3 in both frames
      let gOff = Math.max(...fr.slice(1).map((f) => Math.abs(f.g - f.root))), inkY = {}, stepX = {}, jump = {}, fade = {};
      for (const k of new Set(fr.flatMap((f) => Object.keys(f.ink)))) { const own = fr.filter((f) => f.ink[k]); const ref = own[0] === fr[0] ? own[0] : own.at(-1); const base = ref.ink[k][1] - ref.g;
        for (const f of fr.slice(1)) if (f.ink[k]?.[2] >= .1) { const d = Math.abs(f.ink[k][1] - f.g - base); if (d > (inkY[k]?.[0] ?? .5)) inkY[k] = [+d.toFixed(2), +f.ink[k][2].toFixed(2), Math.round(f.t)]; }
        for (let i = 1; i < fr.length; i++) { const a = fr[i-1].ink[k], z = fr[i].ink[k]; if (a && z) { const o = Math.max(a[2], z[2]); if (Math.max(Math.abs(z[0] - a[0]), Math.abs(z[1] - a[1])) > .5 && o > (jump[k]?.[0] ?? .05)) jump[k] = [+o.toFixed(2), +(z[0] - a[0]).toFixed(1), +(z[1] - a[1]).toFixed(1)]; const w = Math.abs(z[2] - a[2]); if (w > (fade[k]?.[0] ?? .3)) fade[k] = [+w.toFixed(2), Math.round(fr[i].t - fr[i-1].t)]; }
        if (a && z && Math.min(a[2], z[2]) >= .3) { const d = Math.max(Math.abs(z[0] - a[0]), Math.abs(z[1] - a[1])); if (d > (stepX[k]?.[0] ?? .5)) stepX[k] = [+d.toFixed(2), +Math.min(a[2], z[2]).toFixed(2), Math.round(fr[i].t - fr[i-1].t)]; } } }
      console.log(s, eng, motion, scheme, form, "|", act, "| leg", leg, "| glass-root", gOff.toFixed(2), "| ink off glass y", JSON.stringify(inkY), "| stepX", JSON.stringify(stepX), again ? `| again ${again}` : "", motion === "reduce" ? "| jump " + JSON.stringify(jump) + " | fade " + JSON.stringify(fade) : "");
      res.push({ s, eng, motion, scheme, form, act, leg, fr }); }
    } finally { await c.close(); } }
} } finally { await b.close(); }
fs.writeFileSync(out, JSON.stringify(res));
