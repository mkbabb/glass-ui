// veil.mjs <label>: a Dialog's veil with the glass drawn, under the opaque switch, the no-GPU mark and reduced transparency. Chromium.
import path from "node:path"; import { HERE, chromium, serve } from "./lib.mjs";
const { base, close } = await serve(path.join(HERE, "builds", process.argv[2] ?? "cure")); const b = await chromium.launch(); let bad = 0;
try { for (const theme of ["light", "dark"]) for (const [name, qs] of [["drawn", ""], ["opaque", "&glass=opaque"], ["power-low", "&power=low"], ["reduced-transparency", ""]]) { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  try { const p = await c.newPage(); if (name === "reduced-transparency") await (await c.newCDPSession(p)).send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
    await p.goto(`${base}/?scene=dialog&theme=${theme}${qs}`); await p.waitForFunction(() => window.__ready === true); await p.waitForTimeout(900);
    const v = await p.evaluate(() => [...document.querySelectorAll(".glass-focus-veil")].map((e) => { const s = getComputedStyle(e); return { display: s.display, filter: s.backdropFilter, opacity: s.opacity }; }));
    const ok = v.length > 0 && (name === "drawn" ? v.every((x) => x.display !== "none") : v.every((x) => x.display === "none")); if (!ok) bad++; console.log(JSON.stringify({ theme, name, veils: v, pass: ok })); } finally { await c.close(); } } } finally { await b.close(); close(); }
process.exitCode = bad ? 1 : 0;
