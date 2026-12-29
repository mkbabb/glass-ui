// frames.mjs: a page-sized Card with moving content, live and still, on the GPU lane. Frames a second with the limit off, and the
// interval's spread with it on. Each arm reads three times in turn (A B C, A B C, A B C), so a load on the machine falls on all alike.
import fs from "node:fs"; import path from "node:path"; import { HERE, chromium, serve } from "./lib.mjs";
const B = Object.fromEntries(await Promise.all(["base", "cure"].map(async (l) => [l, await serve(path.join(HERE, "builds", l))]))); const out = [];
const ARMS = [["no card", "cure", "&card=0"], ["12.0.0 live, 8px", "cure", ""], ["12.0.0 still", "cure", "&mode=static"], ["12.0.0 solid", "cure", `&cs=${encodeURIComponent("--glass-level: 0;")}`], ["11.5.0 live, 16px", "base", ""], ["11.5.0 still", "base", "&mode=static"]];
const GPU = ["--ignore-gpu-blocklist", "--use-angle=metal", "--enable-gpu-rasterization"];
const LANES = [["free", ["--disable-frame-rate-limit", "--disable-gpu-vsync"], 2, 1440, 900], ["paced", [], 2, 1440, 900], ["free", ["--disable-frame-rate-limit", "--disable-gpu-vsync"], 3, 390, 844], ["no GPU", null, 1, 1440, 900]];
// "drawn" is DirectRenderer::DrawFrame in the browser's own trace: the frames the compositor put out, not the callbacks script had.
try { for (const [lane, extra, dpr, w, h] of LANES) {
  const b = await chromium.launch({ args: extra ? [...GPU, ...extra] : [] });
  try { for (let round = 0; round < 3; round++) for (const [arm, l, qs] of ARMS) { const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
    try { const p = await c.newPage(); await p.goto(`${B[l].base}/?scene=page${qs}`); await p.waitForFunction(() => window.__ready); await p.waitForTimeout(500);
      const cdp = await b.newBrowserCDPSession(); let drawn = 0; cdp.on("Tracing.dataCollected", ({ value }) => { for (const e of value) if (e.name === "DirectRenderer::DrawFrame" && e.ph !== "E") drawn++; });
      await cdp.send("Tracing.start", { traceConfig: { includedCategories: ["viz"] }, transferMode: "ReportEvents" });
      const r = await p.evaluate(async () => { const g = document.createElement("canvas").getContext("webgl2"), e = g?.getExtension("WEBGL_debug_renderer_info"); const card = document.querySelector('[data-probe="page-card"]'); const ts = []; await new Promise((done) => { const s = performance.now(); const f = (t) => { ts.push(t); performance.now() - s < 2500 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
        const d = ts.slice(1).map((t, i) => t - ts[i]).sort((x, y) => x - y); return { gpu: e && g.getParameter(e.UNMASKED_RENDERER_WEBGL), filter: getComputedStyle(card).backdropFilter, span: ts.at(-1) - ts[0], p50: +d[d.length >> 1].toFixed(1), p95: +d[Math.floor(d.length * 0.95)].toFixed(1) }; });
      const over = new Promise((done) => cdp.once("Tracing.tracingComplete", done)); await cdp.send("Tracing.end"); await over; await cdp.detach();
      out.push({ lane, width: w, dpr, arm, round, ...r, drawn: Math.round(drawn / (r.span / 1000)) }); } finally { await c.close(); } } } finally { await b.close(); } } } finally { for (const s of Object.values(B)) s.close(); }
fs.writeFileSync(path.join(HERE, "../readings/frames.json"), JSON.stringify(out).replaceAll("},{", "},\n{"));
for (const g of new Set(out.map((r) => `${r.lane}: ${r.gpu}`))) console.log(g);
for (const k of new Set(out.map((r) => `${r.lane} ${r.width} ${r.arm}`))) { const q = out.filter((r) => `${r.lane} ${r.width} ${r.arm}` === k); console.log(k.padEnd(34), "drawn a second", q.map((r) => r.drawn).join("/"), " p50 ms", q.map((r) => r.p50).join("/"), " p95 ms", q.map((r) => r.p95).join("/"), q[0].filter); }
