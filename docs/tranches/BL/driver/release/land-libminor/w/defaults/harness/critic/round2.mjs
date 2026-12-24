// round2.mjs <label> <engine>: a second crossing before the first ends, and a held field under a site's stopPropagation.
import { F, run, cell } from "../lib.mjs";
const [, , label, engine] = process.argv;
await run(engine, `${F}/trees/out/${label}`, async (b, u) => {
  for (const [name, first, second, gap, wait] of [["single back", null, -1, 0], ["back over back", -1, -1, 120], ["back over forward", 1, -1, 120], ["back over forward, late", 1, -1, 300], ["back over forward rtl", 1, -1, 120]]) {
    const rtl = name.endsWith("rtl");
    try {
    const r = await cell(b, u, { scene: "place", dir: rtl ? "rtl" : "" }, (p) => p.evaluate(async ([first, second, gap]) => {
      const R = document.documentElement, cs = (q) => getComputedStyle(R, `::view-transition-${q}(gl-route-window)`);
      if (first !== null) { go(first, "both"); await new Promise((k) => setTimeout(k, gap)); }
      go(second, "both"); const t0 = performance.now(), fr = [];
      while (performance.now() - t0 < 900) { await new Promise(requestAnimationFrame); const A = document.getAnimations().filter((a) => a.effect?.pseudoElement?.startsWith("::view-transition")); if (!A.length) { if (fr.length) break; continue; }
        fr.push({ t: Math.round(performance.now() - t0), x: cs("new").translate, old: cs("old").translate, g: cs("group").transform, dir: R.style.getPropertyValue("--route-direction"), placed: R.hasAttribute("data-route-placed"), names: [...new Set(A.map((a) => a.effect.pseudoElement.replace("::view-transition-", "")))].join(" ") }); }
      return { n: fr.length, first: fr[0], second: fr[1], mid: fr[4], places: new Set(fr.map((f) => f.g)).size };
    }, [first, second, gap]));
    console.log(label, engine, name, JSON.stringify(r)); } catch (e) { console.log(name, "ERR", e.message.slice(0, 200)); }
  }
  const s = await cell(b, u, { scene: "engage" }, async (p) => {
    const i = await p.locator('[data-t="number"] [data-slot="increment"]').boundingBox();
    await p.evaluate(() => document.querySelector('[data-t="number"]').parentElement.addEventListener("pointerup", (e) => e.stopPropagation()));
    await p.mouse.move(i.x + 9, i.y + 9); await p.mouse.down(); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(500);
    return p.evaluate(() => ({ held: document.querySelector('[data-t="number"]').hasAttribute("data-held"), h: box(document.querySelector('[data-t="number"]')).h, v: get("nf"), v2: null }));
  }); console.log(label, engine, "pointerup stopped", JSON.stringify(s));
});
