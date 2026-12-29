import { createRequire } from "node:module";
import { serve } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200/tools/serve.mjs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json")("playwright");
const eng = process.argv[2];
const server = await serve("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200/trees/dist-c2-probe");
const base = `http://127.0.0.1:${server.address().port}`;
const b = await pw[eng].launch();
try { for (const [n, o] of [["contrast", { contrast: "more" }], ["forced", { forcedColors: "active" }]]) for (const cs of ["light", "dark"]) {
  const c = await b.newContext({ viewport: { width: 1000, height: 420 }, colorScheme: cs, ...o }); try {
    const p = await c.newPage(); await p.goto(`${base}/?c=corners&scheme=${cs}`); await p.waitForFunction(() => window.__ready);
    const read = () => p.evaluate(() => Object.fromEntries(["b-md", "b-cell", "b-icon", "b-sel"].map(k => { const e = document.querySelector("." + k), t = e.querySelector(".glass-chip__toggle"), f = x => { const s = getComputedStyle(x), r = x.getBoundingClientRect(); return [r.width.toFixed(1) + "x" + r.height.toFixed(1), "border " + s.borderTopWidth + " " + s.borderTopStyle, "outline " + s.outlineWidth + " " + s.outlineStyle + " " + s.outlineOffset]; }; return [k, { root: f(e), ...(t && { toggle: f(t) }) }]; })));
    const off = await read(); await p.evaluate(() => { for (const k of ["b-md", "b-cell", "b-icon", "b-sel"]) { const e = document.querySelector("." + k); (e.querySelector(".glass-chip__toggle") ?? e).click(); } }); await p.waitForTimeout(500); const on = await read();
    for (const k in off) console.log(eng, n, cs, k, "\n  off", JSON.stringify(off[k]), "\n  on ", JSON.stringify(on[k]));
    await p.screenshot({ path: `/private/tmp/claude-504/s/988127592248/scratchpad/${eng}-${n}-${cs}.png`, clip: { x: 0, y: 240, width: 1000, height: 90 } });
  } finally { await c.close(); } }
} finally { await b.close(); server.close(); }
