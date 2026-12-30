// node cap.mjs: 11.4.1 (5613) at 390: a scrolled dock's corners as they are, and with the cut set to the rest.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const b = await pw.chromium.launch();
try {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, deviceScaleFactor: 2 });
  const p = await c.newPage();
  for (const path of ["/dock/capsule", "/dock/nav", "/dock/chrome", "/dock/dials", "/dock/action-row"]) {
    await p.goto("http://localhost:5613" + path); await p.waitForTimeout(1200);
    const read = () => p.evaluate(async () => { const out = [];
      for (const d of document.querySelectorAll(".glass-dock")) { const r = d.querySelector(".dock-run.is-active"), g = d.querySelector(".dock-plate"); if (!r || !g) continue; const max = r.scrollWidth - r.clientWidth; if (max < 8) continue;
        r.style.scrollSnapType = "none"; const row = []; for (const f of [0, .5, 1]) { r.scrollLeft = max * f; await new Promise((k) => setTimeout(k, 120)); const s = getComputedStyle(g); row.push([s.borderTopLeftRadius, s.borderTopRightRadius].join("/")); } out.push(`${max}px over: ${row.join("  ")}`); } return out; });
    const was = await read(); if (!was.length) continue;
    const t = await p.addStyleTag({ content: ".glass-dock{--dock-cap-cut:var(--dock-cap-rest)}" }); await p.waitForTimeout(200);
    console.log(path, "\n  as is ", was.join(" | "), "\n  cured ", (await read()).join(" | ")); await t.evaluate((e) => e.remove());
  }
  await c.close();
} finally { await b.close(); }
