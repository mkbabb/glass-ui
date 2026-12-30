// node three.mjs <scheme>: 11.4.1's demo as it is and with the three corner tokens set warm; one picture a page, and any wide or tall part drawn as an ellipse.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const scheme = process.argv[2] ?? "light", dir = new URL(".", import.meta.url).pathname;
const WARM = ":root{--radius-control:var(--radius-stadium)!important;--radius-surface:20px!important;--radius-mark:8px!important}";
const b = await pw.chromium.launch();
try {
  const c = await b.newContext({ viewport: { width: 1100, height: 720 }, colorScheme: scheme }), p = await c.newPage();
  for (const x of ["display/buttons", "forms/inputs", "forms/select", "forms/chip", "navigation/tabs", "display/card", "containers/dropdown-menu", "forms/textarea", "data/data-table", "forms/toggle"]) {
    await p.goto("http://localhost:5613/" + x); await p.waitForTimeout(700); const n = x.replace("/", "-");
    await p.screenshot({ path: `${dir}${n}-${scheme}-a.png` });
    await p.addStyleTag({ content: WARM }); await p.waitForTimeout(450); await p.screenshot({ path: `${dir}${n}-${scheme}-b.png` });
    console.log(x, JSON.stringify(await p.evaluate(() => { const o = {}; for (const e of document.querySelectorAll("main *")) { const s = getComputedStyle(e), r = parseFloat(s.borderTopLeftRadius), q = e.getBoundingClientRect(); if (!r || q.width < 20 || q.height < 20) continue; const d = Math.min(r, q.width / 2, q.height / 2); if (q.height > 60 && d > 26) { const k = (e.className?.baseVal ?? e.className ?? "").toString().split(" ")[0] || e.tagName; o[k] = `${Math.round(q.width)}x${Math.round(q.height)} r${Math.round(d)}`; } } return o; })));
  }
  await c.close();
} finally { await b.close(); }
