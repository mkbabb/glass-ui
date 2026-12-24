// hang3.mjs <label>: Chromium's own answer to a read of a picture that isn't in the crossing.
import { F, run, cell } from "../lib.mjs";
const [, , label] = process.argv;
await run("chromium", `${F}/trees/out/${label}`, async (b, u) => {
  const job = cell(b, u, { scene: "place" }, (p) => p.evaluate(async () => { nav("route"); let n = 0; const t0 = performance.now(); while (performance.now() - t0 < 700) { await new Promise(requestAnimationFrame); if (document.getAnimations().some((a) => a.effect?.pseudoElement)) { n++; getComputedStyle(document.documentElement, "::view-transition-new(nobody)").translate; } } return n; }));
  console.log(label, await Promise.race([job, new Promise((k) => setTimeout(() => k("STUCK"), 6000))]));
}).catch(() => {});
process.exit(0);
