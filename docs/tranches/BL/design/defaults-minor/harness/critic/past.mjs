// past.mjs <label> <engine>: a throw let go at its last rest, still moving outward.
import { F, run, cell } from "../lib.mjs";
const [, , label, engine] = process.argv;
await run(engine, `${F}/trees/out/${label}`, async (b, u) => {
  for (const [t, step] of [["tabs", 30], ["tabs", 60], ["sheet", 40], ["sheet", 80], ["sheet", 160]]) {
    const r = await cell(b, u, { scene: t === "sheet" ? "sheet" : "engage" }, async (p) => {
      const body = t === "sheet" ? '[data-t="sheet"]' : '[data-t="tabs-full"] .segmented-indicator', grab = t === "sheet" ? '[data-slot="sheet-detent-handle"]' : body;
      if (t === "sheet") { await p.locator('[data-open="sheet"]').click(); await p.waitForTimeout(1200); }
      const bb = await p.locator(grab).first().boundingBox(); let x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
      const host = t === "tabs" ? await p.locator('[data-t="tabs-full"]').boundingBox() : null;
      await p.evaluate((q) => { window.__f = (async () => { window.__up = 0; addEventListener("pointerup", () => (window.__up = performance.now()), { capture: true, once: true }); return film(() => { const e = document.querySelector(q); return e ? { ...box(e), up: window.__up ? performance.now() - window.__up : 0 } : null; }, 3000); })(); }, body);
      await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(60);
      // slowly to the last rest, then one quick step outward
      const to = t === "tabs" ? host.x + host.width - bb.width / 2 - 4 : 60;
      for (let i = 1; i <= 20; i++) { await p.mouse.move(t === "tabs" ? x + ((to - x) * i) / 20 : x, t === "tabs" ? y : y + ((to - y) * i) / 20); await p.waitForTimeout(16); }
      await p.waitForTimeout(16);
      await p.mouse.move(t === "tabs" ? to + step : x, t === "tabs" ? y : to - Math.min(step, 58)); await p.mouse.up();
      const g = (await p.evaluate(() => window.__f)).filter((s) => s.up > 0), z = g.at(-1), d = (s) => (t === "tabs" ? s.x - z.x : z.y - s.y);
      return { step, rest: t === "tabs" ? z.x : z.y, restEdge: t === "tabs" ? z.x + z.w : z.y, hostEdge: host && host.x + host.width, at: +d(g[0]).toFixed(1), past: +Math.max(...g.map(d)).toFixed(1), h: t === "sheet" ? [g[0].h, z.h, Math.max(...g.map((s) => s.h))] : undefined, frames: g.length };
    }); console.log(label, engine, t, JSON.stringify(r)); }
});
