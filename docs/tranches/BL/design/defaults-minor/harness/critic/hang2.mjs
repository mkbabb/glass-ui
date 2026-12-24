// hang2.mjs <label>: which read stops the page after a window crossing gives way to a page crossing.
import { F, run, cell } from "../lib.mjs";
const [, , label] = process.argv;
for (const [name, w1, reads] of [["animations only", "both", 0], ["new(root)", "both", 1], ["new(gl-route-window)", "both", 2], ["both reads", "both", 3], ["page alone, both reads", null, 3]]) {
  await run("chromium", `${F}/trees/out/${label}`, async (b, u) => {
    const job = cell(b, u, { scene: "place" }, (p) => p.evaluate(async ([w1, reads]) => {
      const R = document.documentElement; if (w1) { go(1, w1); await new Promise((k) => setTimeout(k, 120)); } go(-1, "none"); const t0 = performance.now(); let n = 0, x = 0;
      while (performance.now() - t0 < 1200) { await new Promise(requestAnimationFrame); const A = document.getAnimations().filter((a) => a.effect?.pseudoElement); if (A.length) n++;
        if (A.length && reads & 1) x = Math.min(x, parseFloat(getComputedStyle(R, "::view-transition-new(root)").translate) || 0); if (A.length && reads & 2) getComputedStyle(R, "::view-transition-new(gl-route-window)").translate; }
      return { n, x, page: document.querySelector("article").dataset.page };
    }, [w1, reads])).catch((e) => ({ err: String(e.message).slice(0, 80) }));
    console.log(label, name, JSON.stringify(await Promise.race([job, new Promise((k) => setTimeout(() => k("STUCK"), 7000))])));
  }).catch((e) => console.log("run", String(e.message).slice(0, 80)));
}
process.exit(0);
