// Stills of the Sheet at rest: node look.mjs chromium --build=<name>
import { open, wait, BUILD } from "./lib.mjs";
const { cell, done } = await open(); const OLD = BUILD.startsWith("base");
const P = { w: 390, h: 844 }, D = { w: 1440, h: 900 };
for (const [n, opts, c] of [["half-390", { detents: [0.5, 0.9], detent: 0.5, foot: true }, P], ["half-390-dark", { detents: [0.5, 0.9], detent: 0.5, foot: true }, { ...P, dark: true }], ["full-390", { detents: [0.5, 1], detent: 1 }, P], ["one-390", { detents: [0.9], body: "one" }, P], ["bottom-390", { rows: 6 }, P], ["half-1440", { detents: [0.4, 0.85], detent: 0.4 }, D], ["end-1440", { side: OLD ? "right" : "end" }, D], ["end-1440-dark", { side: OLD ? "right" : "end" }, { ...D, dark: true }], ["sidedet-1440", { side: OLD ? "right" : "end", detents: [0.3, 0.6], detent: 0.3 }, D], ["topdet-390", { side: "top", detents: [0.4, 0.8], detent: 0.4 }, P]])
    await cell(n, { scene: "sheet", opts, ...c }, async (p) => { await p.evaluate(() => w.set("open", true)); await wait(p, 1000); await p.screenshot({ path: `../readings/look/${BUILD}-${n}.png` }); return { pass: true }; });
await done("look");
