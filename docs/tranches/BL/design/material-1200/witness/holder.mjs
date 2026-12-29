// holder.mjs <label>: two checks of the round's parts in Chromium. A placeholder's ink fades when its field turns invalid; and what finding a row's box by
// `:has()` costs, as the style time of a page of 20,000 boxes with the rule and without it, built and then changed a class at a time.
import path from "node:path"; import { HERE, chromium, serve } from "./lib.mjs";
const S = await serve(path.join(HERE, "builds", process.argv[2])), b = await chromium.launch();
try {
  const c = await b.newContext({ viewport: { width: 1440, height: 1000 } });
  try {
    const p = await c.newPage(); await p.goto(`${S.base}/?scene=hostfields&theme=light`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(500);
    console.log("placeholder", await p.evaluate(async () => { const f = document.querySelector('[data-f="page|valid placeholder"]'), ink = () => getComputedStyle(f, "::placeholder").color, out = [ink()]; f.setAttribute("data-state", "invalid"); for (let i = 0; i < 24; i++) { await new Promise(requestAnimationFrame); if (out.at(-1) !== ink()) out.push(ink()); } return `${out.length} inks: ${out[0]} to ${out.at(-1)}`; }));
    const s = await c.newCDPSession(p); await s.send("Performance.enable"); const style = async () => (await s.send("Performance.getMetrics")).metrics.find((m) => m.name === "RecalcStyleDuration").value * 1000;
    for (const drop of [false, true, false, true]) {
      await p.goto(`${S.base}/?scene=hostmenu&theme=dark`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(500);
      const cut = await p.evaluate((drop) => { let n = 0; const walk = (l) => { for (let i = l.cssRules.length - 1; i >= 0; i--) { const r = l.cssRules[i]; if (r.selectorText?.includes(":has(> .glass-menu-row)")) { n++; if (drop) l.deleteRule(i); } else if (r.cssRules) walk(r); } }; for (const x of document.styleSheets) walk(x); return n; }, drop);
      const t0 = await style(); await p.evaluate(() => { const d = document.createElement("div"); d.id = "many"; d.innerHTML = '<div class="a"><p><b>x</b><i>y</i></p></div>'.repeat(5000); document.body.append(d); d.offsetHeight; }); const t1 = await style();
      await p.evaluate(() => { const k = document.querySelectorAll("#many p"); for (let i = 0; i < 200; i++) { k[i * 20].classList.toggle("z"); k[i * 20].append(document.createElement("u")); document.body.offsetHeight; } }); const t2 = await style();
      console.log(`${drop ? "without" : "with"} the rule (${cut} found): ${(t1 - t0).toFixed(1)} ms to style 20,000 boxes, ${(t2 - t1).toFixed(1)} ms for 200 changes`);
    }
  } finally { await c.close(); }
} finally { await b.close(); S.close(); }
