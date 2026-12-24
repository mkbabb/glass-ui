// round3.mjs <label> <engine>: crossings begun in quick succession, of mixed classes, and beside a page's own; a throw let go at the first tab, and a Sheet thrown the other way.
import { F, run, cell } from "../lib.mjs";
const [, , label, engine] = process.argv;
const SEQ = {
  "1,1 at 0": [["go", 1, 0], ["go", 1]], "1,-1 at 0": [["go", 1, 0], ["go", -1]], "1,-1 at 16": [["go", 1, 16], ["go", -1]], "1,-1 at 40": [["go", 1, 40], ["go", -1]],
  "1,1,1,-1 at 60": [["go", 1, 60], ["go", 1, 60], ["go", 1, 60], ["go", -1]],
  "zoom then -1 at 150": [["nav", "zoom", 150], ["go", -1]], "collapse then 1 at 100": [["nav", "collapse", 100], ["go", 1]],
  "1 then zoom at 150": [["go", 1, 150], ["nav", "zoom"]], "1 then route at 150": [["go", 1, 150], ["nav", "route"]],
  "page then window at 120": [["go", 1, 120, "none"], ["go", -1]], "window then page at 120": [["go", 1, 120], ["go", -1, 0, "none"]],
  "window, then the page's own at 120": [["go", 1, 120], ["own"]],
};
const only = process.argv[4];
await run(engine, `${F}/trees/out/${label}`, async (b, u) => {
  for (const reduced of [false, true]) for (const [k, seq] of Object.entries(only === "tabs" ? {} : SEQ)) {
    if (reduced && !/^1,-1 at 40|page then/.test(k)) continue;
    const r = await cell(b, u, { scene: "place", reduced }, (p) => p.evaluate(async (seq) => {
      const R = document.documentElement, W = (ms) => new Promise((k) => setTimeout(k, ms)), start = document.querySelector("article").dataset.page;
      for (const [f, a, gap, w] of seq) { if (f === "go") go(a, w ?? "both"); else if (f === "nav") nav(a); else document.startViewTransition(() => {}); if (gap) await W(gap); }
      const t0 = performance.now(), seen = {}; let x = 0, n = 0, wall = 0, own = R.outerHTML.slice(0, 0);
      while (performance.now() - t0 < 1500) { await new Promise(requestAnimationFrame); const A = document.getAnimations().filter((a) => a.effect?.pseudoElement?.startsWith("::view-transition")); if (!A.length) { if (n) break; continue; } n++; wall = performance.now() - t0;
        for (const a of A) seen[a.effect.pseudoElement.replace("::view-transition-", "") + " " + a.animationName] = Math.round(a.effect.getComputedTiming().endTime);
        for (const q of ["gl-route-window", "root"]) { if (!A.some((a) => a.effect.pseudoElement === `::view-transition-new(${q})`)) continue; const v = parseFloat(getComputedStyle(R, `::view-transition-new(${q})`).translate) || 0; if (Math.abs(v) > Math.abs(x)) x = v; } }
      await W(120);
      return { x: Math.round(x), frames: n, wall: Math.round(wall), page: start + ">" + document.querySelector("article").dataset.page, left: [...R.getAttributeNames().filter((a) => a.startsWith("data-route")), R.getAttribute("style") ?? "", ...[...document.querySelectorAll('article[style*="view-transition-name"]')].map((e) => e.style.viewTransitionName)].filter(Boolean), seen };
    }, seq));
    console.log(reduced ? "reduced" : "", k, JSON.stringify(r));
  }
  for (const [name, from, dx, steps] of [["first tab, past", 0, -40, 1], ["third to first, past", 2, -900, 2], ["middle, small push", 1, 9, 1]]) {
    const r = await cell(b, u, { scene: "engage" }, async (p) => {
      const tabs = p.locator('[data-t="tabs-full"] button'); await p.evaluate((v) => set("tab", v), "abc"[from]); await p.waitForTimeout(900);
      const bb = await p.locator('[data-t="tabs-full"] .segmented-indicator').boundingBox(), first = await tabs.first().boundingBox(), x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
      const f = p.evaluate(() => film(() => { const e = document.querySelector('[data-t="tabs-full"] .segmented-indicator'); return e ? box(e) : null; }, 1500));
      await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx * 0.5, y); await p.mouse.move(x + dx, y); await p.mouse.up(); const s = await f; return { min: Math.min(...s.map((q) => q.x)), max: Math.max(...s.map((q) => q.x)), end: s.at(-1).x, tab0: first.x, value: await p.evaluate(() => get("tab")) };
    }); console.log(name, JSON.stringify(r));
  }
});
