// node trace.mjs <port> <name> : what the page does per frame in an open, a fold and a moving mark (Chromium, counts not times).
import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name] = process.argv.slice(2);
const dir = new URL("./trace/", import.meta.url).pathname; mkdirSync(dir, { recursive: true });
const NAMES = { UpdateLayoutTree: "style", Layout: "layout", PrePaint: "prepaint", Paint: "paint", FireAnimationFrame: "raf", Layerize: "layerize", Commit: "commit", RasterTask: "raster" };
const b = await pw.chromium.launch(); const out = {};
async function traced(p, c, act, ms) {
  const s = await c.newCDPSession(p); const ev = [];
  s.on("Tracing.dataCollected", (d) => ev.push(...d.value));
  await s.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "devtools.timeline.frame", "disabled-by-default-devtools.timeline.stack"] } });
  await act(); await p.waitForTimeout(ms);
  const done = new Promise((r) => s.once("Tracing.tracingComplete", r)); await s.send("Tracing.end"); await done; await s.detach();
  const main = ev.filter((e) => e.name === "FireAnimationFrame" || e.name === "UpdateLayoutTree").map((e) => e.pid + ":" + e.tid);
  const top = main.sort((a, b) => main.filter((x) => x === b).length - main.filter((x) => x === a).length)[0];
  const e2 = ev.filter((e) => e.pid + ":" + e.tid === top && e.ph === "X").sort((a, b) => a.ts - b.ts);
  const commits = ev.filter((e) => e.pid + ":" + e.tid === top && e.name === "Commit").map((e) => e.ts).sort((a, b) => a - b);
  const frames = []; let prev = -Infinity;
  for (const t of commits) {
    const f = { style: 0, layout: 0, prepaint: 0, paint: 0, raf: 0, layerize: 0, elements: 0, forced: 0, scriptUs: 0, layoutUs: 0, styleUs: 0, paintUs: 0 };
    for (const e of e2) if (e.ts > prev && e.ts <= t) { const k = NAMES[e.name]; if (k && k in f) f[k]++; if (e.name === "UpdateLayoutTree") { f.elements += e.args.elementCount ?? 0; f.styleUs += e.dur; } if (e.name === "Layout") { f.layoutUs += e.dur; if (e.args.beginData?.stackTrace) f.forced++; } if (e.name === "Paint" || e.name === "PrePaint") f.paintUs += e.dur; if (e.name === "FireAnimationFrame") f.scriptUs += e.dur; }
    frames.push(f); prev = t;
  }
  const busy = frames.filter((f) => f.raf || f.style || f.layout);
  const med = (k) => { const v = busy.map((f) => f[k]).sort((a, b) => a - b); return v[v.length >> 1] ?? 0; };
  const mean = (k) => +(busy.reduce((a, f) => a + f[k], 0) / Math.max(1, busy.length)).toFixed(2);
  return { commits: commits.length, busy: busy.length, withLayout: busy.filter((f) => f.layout).length, withPaint: busy.filter((f) => f.paint).length, median: Object.fromEntries(Object.keys(frames[0] ?? {}).map((k) => [k, med(k)])), mean: Object.fromEntries(Object.keys(frames[0] ?? {}).map((k) => [k, mean(k)])) };
}
try {
  for (const [page, kind] of [["canvas-tools", "fold"], ["nav", "mark"]]) {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
    try {
      const p = await c.newPage(); p.setDefaultTimeout(6000);
      await p.goto(`http://localhost:${port}/dock/${page}`, { waitUntil: "load", timeout: 40000 });
      const d = p.locator("main .glass-dock").first(); await d.waitFor({ timeout: 20000 }); await p.waitForTimeout(1500);
      out.idle ??= await traced(p, c, async () => {}, 600);
      if (kind === "fold") {
        const q = await d.boundingBox();
        out.open = await traced(p, c, () => p.mouse.move(q.x + 24, q.y + q.height / 2, { steps: 3 }), 900); out.openCls = await d.getAttribute("class");
        await p.waitForTimeout(500);
        // Escape or the idle window folds it.
        out.fold = await traced(p, c, async () => { await p.mouse.move(5, 700, { steps: 3 }); await p.waitForFunction(() => document.querySelector("main .glass-dock").hasAttribute("data-morphing") || document.querySelector("main .glass-dock").classList.contains("collapsed"), null, { timeout: 15000 }).catch(() => {}); }, 900); out.foldCls = await d.getAttribute("class");
      } else {
        const seats = d.locator(".dock-tab-button, [data-glass-dock-seat]").filter({ visible: true });
        await seats.first().hover(); await p.waitForTimeout(500);
        out.markSeat = await seats.first().innerText();
        out.mark = await traced(p, c, () => seats.first().click(), 900);
        out.marked = await d.evaluate((e) => !!e.querySelector(".dock-run-mark"));
      }
    } catch (e) { out[page + "Err"] = String(e).slice(0, 200); } finally { await c.close(); }
  }
} finally { await b.close(); }
writeFileSync(`${dir}${name}.json`, JSON.stringify(out, null, 1));
for (const k of ["idle", "open", "fold", "mark"]) if (out[k]) console.log(name, k, "busy", out[k].busy, "layoutFrames", out[k].withLayout, "paintFrames", out[k].withPaint, "mean", JSON.stringify(out[k].mean));
console.log(out.canvasErr ?? "", out["canvas-toolsErr"] ?? "", out.navErr ?? "", out.openCls, "|", out.foldCls, "| marked", out.marked, out.markSeat);
