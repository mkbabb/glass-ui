// node count.mjs <port> <name>: forced style and layout passes (those with a script stack) while a dock opens and folds.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name] = process.argv.slice(2);
const b = await pw.chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
try {
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await c.newPage(); const err = []; p.on("pageerror", (e) => err.push(String(e).slice(0, 150)));
  for (const path of ["capsule", "transport"]) {
    await p.goto(`http://localhost:${port}/dock/${path}`); await p.waitForTimeout(2500);
    const root = p.locator("main .glass-dock").first(); if (!(await root.count())) { console.log(name, path, "no dock"); continue; }
    const cls = () => root.evaluate((e) => (e.classList.contains("collapsed") ? "folded" : "open"));
    for (let n = 0; n < 2; n++) for (const act of ["open", "fold"]) {
      const from = await cls(); const cdp = await c.newCDPSession(p); const ev = []; cdp.on("Tracing.dataCollected", (d) => ev.push(...d.value));
      await cdp.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["devtools.timeline", "disabled-by-default-devtools.timeline.stack", "disabled-by-default-devtools.timeline"] } });
      if (act === "open") await root.hover(); else await p.mouse.move(5, 895);
      await p.waitForTimeout(act === "open" ? 900 : 3600);
      const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r)); await cdp.send("Tracing.end"); await done; await cdp.detach();
      const all = ev.filter((e) => e.name === "UpdateLayoutTree" || e.name === "Layout");
      const forced = ev.filter((e) => (e.name === "UpdateLayoutTree" || e.name === "Layout") && e.args?.beginData?.stackTrace?.length);
      const at = {}; for (const e of forced) { const f = e.args.beginData.stackTrace[0]; const k = `${e.name === "Layout" ? "L" : "S"}:${f.functionName || "?"}`; at[k] = (at[k] ?? 0) + 1; }
      const ms = forced.reduce((s, e) => s + (e.dur ?? 0), 0) / 1000;
      console.log(name, path, act, `${from}->${await cls()}`, "forced", forced.length, ms.toFixed(1) + "ms", "all style+layout", all.length, (all.reduce((s, e) => s + (e.dur ?? 0), 0) / 1000).toFixed(1) + "ms", JSON.stringify(Object.entries(at).sort((a, b) => b[1] - a[1]).slice(0, 5)));
    }
  }
  if (err.length) console.log("errors", err.slice(0, 3));
} finally { await b.close(); }
