// probe-mech.mjs (round 14) <engine> <out.json>: how an engine composes a fade on an element whose own opacity a
// site rule fades (daraksha's veil: opacity 0 on a 233 ms ease-out transition), with no dock: a bare page by
// setContent. Per cell, an element at opacity 1; the fade (140 ms ease-out, fill forwards) starts at t0 by one of
//   pinned   the cure's: inline opacity at the first keyframe, keyframes [0, shown] (replace)
//   implicit no inline write, keyframes [{opacity: 0, offset: 0}] (the end keyframe implicit: the underlying value)
//   lift     implicit, with an inline opacity 0 for the first frame, removed in the second animation frame
//   addneg   no inline write, keyframes [-shown, 0] composited by addition onto the element's own opacity
//   filter   the element's opacity left alone; inline filter opacity(0) and keyframes filter opacity(0) to opacity(1)
//            (what shows is the opacity times the filter's)
// and the veil is set 60 ms before t0 (before) or three frames after it (after). The fade is cancelled at 150 ms
// (the fade's end), as the dock does. Per frame (an animation-frame read): the element's opacity and whether a
// CSS transition runs on it. One browser per run, a context per cell, each closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const [engine = "chromium", out] = process.argv.slice(2);
const HTML = `<!doctype html><style>
.r { width: 80px; height: 40px; background: #234; }
.veil .r { opacity: 0; transition: opacity 233ms ease-out; }
</style><body><div class="w"><div class="r"></div></div></body>`;
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version(), cells: {} };
try {
  for (const mode of ["pinned", "implicit", "lift", "addneg", "filter"]) {
    for (const veil of ["before", "after"]) {
      const ctx = await browser.newContext({ viewport: { width: 400, height: 300 } });
      try {
        const page = await ctx.newPage();
        await page.setContent(HTML);
        await page.waitForTimeout(200);
        res.cells[`${mode}/${veil}`] = await page.evaluate(async ([mode, veil]) => {
          const w = document.querySelector(".w"), r = document.querySelector(".r");
          const rows = []; let t0 = 0, on = true, f = 0;
          const tick = (now) => { if (!on) return; f++; rows.push({ f, t: +(now - t0).toFixed(1), o: +((+getComputedStyle(r).opacity) * (+(/opacity\(([^)]+)\)/.exec(getComputedStyle(r).filter)?.[1] ?? 1))).toFixed(3), tr: r.getAnimations().filter((a) => "transitionProperty" in a).map((a) => a.playState).join(","), n: r.getAnimations().length }); requestAnimationFrame(tick); };
          await new Promise((k) => requestAnimationFrame(() => requestAnimationFrame(k)));
          if (veil === "before") { w.classList.add("veil"); await new Promise((k) => setTimeout(k, 60)); }
          await new Promise((k) => requestAnimationFrame(k));
          t0 = performance.now();
          const timing = { duration: 140, easing: "ease-out", fill: "forwards" };
          const shown = +getComputedStyle(r).opacity;
          let a;
          if (mode === "pinned") { r.style.opacity = "0"; a = r.animate([{ opacity: 0 }, { opacity: shown }], timing); }
          else if (mode === "implicit") a = r.animate([{ opacity: 0, offset: 0 }], timing);
          else if (mode === "addneg") a = r.animate([{ opacity: -shown }, { opacity: 0 }], { ...timing, composite: "add" });
          else if (mode === "filter") { r.style.filter = "opacity(0)"; a = r.animate([{ filter: "opacity(0)" }, { filter: "opacity(1)" }], timing); }
          else { r.style.opacity = "0"; a = r.animate([{ opacity: 0, offset: 0 }], timing); let k = 0; const lift = () => { if (++k < 2) return requestAnimationFrame(lift); r.style.removeProperty("opacity"); }; requestAnimationFrame(lift); }
          requestAnimationFrame(tick);
          if (veil === "after") { let k = 0; const v = () => { if (++k < 3) return requestAnimationFrame(v); w.classList.add("veil"); rows.push({ veil: +(performance.now() - t0).toFixed(1) }); }; requestAnimationFrame(v); }
          await new Promise((k) => setTimeout(k, 150));
          a.cancel(); r.style.removeProperty("opacity"); r.style.removeProperty("filter"); rows.push({ cancel: +(performance.now() - t0).toFixed(1) });
          await new Promise((k) => setTimeout(k, 260));
          on = false;
          return { shown, rows };
        }, [mode, veil]);
      } finally { await ctx.close(); }
    }
  }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
for (const [k, c] of Object.entries(res.cells)) console.log(engine, k, "shown", c.shown, c.rows.map((r) => r.veil != null ? `V@${r.veil}` : r.cancel != null ? `X@${r.cancel}` : `${r.o}${r.tr ? "T" : ""}`).join(" "));
