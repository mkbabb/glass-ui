// node shapes.mjs <port> <name> : the corner each shape gives a dock and its seats, folded and open, and the dock's ends at 390 px as its run scrolls.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const [port, name] = process.argv.slice(2); const dir = new URL("./shots/", import.meta.url).pathname;
const b = await pw.chromium.launch();
try {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  const p = await c.newPage(); p.setDefaultTimeout(6000);
  for (const page of ["nav", "rail", "canvas-tools"]) {
    await p.goto(`http://localhost:${port}/dock/${page}`, { waitUntil: "load", timeout: 40000 }); await p.locator("main .glass-dock").first().waitFor({ timeout: 20000 }); await p.waitForTimeout(900);
    const r = await p.evaluate(async () => { const d = document.querySelector("main .glass-dock"); const own = [...d.classList].find((x) => x.startsWith("shape-")); const o = {}; const px = (e) => { if (!e) return "-"; const s = getComputedStyle(e); return s.borderRadius; };
      for (const s of ["pill", "rounded", "card"]) { d.classList.remove("shape-pill", "shape-rounded", "shape-card"); d.classList.add("shape-" + s); await new Promise((q) => setTimeout(q, 350)); const pl = d.querySelector(".dock-plate"), q = pl.getBoundingClientRect(); o[s] = `plate ${Math.round(q.width)}x${Math.round(q.height)} r ${px(pl)} seat r ${px(d.querySelector(".dock-icon-button, .dock-tab-button"))} mark r ${px(d.querySelector(".dock-run-mark"))}`; }
      return { own, folded: d.classList.contains("collapsed"), ...o }; });
    console.log(name, page, JSON.stringify(r));
  }
  await c.close();
  const m = await b.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const q = await m.newPage(); q.setDefaultTimeout(6000);
  await q.goto(`http://localhost:${port}/dock/capsule`, { waitUntil: "load", timeout: 40000 }); await q.locator("main .glass-dock").first().waitFor({ timeout: 20000 }); await q.waitForTimeout(1200);
  const d = q.locator("main .glass-dock").first(); await d.scrollIntoViewIfNeeded();
  for (const f of [0, 0.5, 1]) {
    const r = await d.evaluate(async (e, f) => { const run = e.querySelector(".dock-run"); if (!run) return "no run"; run.scrollTo({ left: (run.scrollWidth - run.clientWidth) * f, behavior: "instant" }); await new Promise((z) => setTimeout(z, 700)); const s = getComputedStyle(e.querySelector(".dock-plate")); return `scroll ${Math.round(run.scrollLeft)} of ${run.scrollWidth - run.clientWidth}: corners ${s.borderTopLeftRadius} ${s.borderTopRightRadius} ${s.borderBottomRightRadius} ${s.borderBottomLeftRadius}`; }, f);
    console.log(name, "capsule 390", r); const z = await d.boundingBox(); await q.screenshot({ path: `${dir}${name}-phone-${f}.png`, clip: { x: 0, y: z.y - 14, width: 390, height: z.height + 28 } });
  }
  await m.close();
} finally { await b.close(); }
