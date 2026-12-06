// r4/ua-clock.mjs <engine>: whether a named pair keeps the engine's own fade, and on what clock, under Reduce Motion
// and a mark on <html>, for three ways to give it a 150 ms linear clock, and for the form the probe page's build made
// of the first (third cut: the minifier dropped the clock from `animation: none 150ms linear`). One browser, a context
// per variant, each closed in finally, each close bounded.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const engine = process.argv[2] || "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bounded = (p) => Promise.race([p.catch(() => {}), sleep(3000)]);
const VAR = {
  "shorthand none 150ms": "html[data-m]::view-transition-group(*){animation:none 150ms linear !important}",
  "longhands only": "html[data-m]::view-transition-group(*){animation-name:none !important;animation-duration:150ms !important;animation-timing-function:linear !important}",
  "the first as built": "html[data-m]::view-transition-group(*){animation:none !important}",
  "group none, pictures 150ms": "html[data-m]::view-transition-group(*){animation-name:none !important}html[data-m]::view-transition-old(*),html[data-m]::view-transition-new(*){animation-duration:150ms;animation-timing-function:linear}",
};
const browser = await pw[engine].launch({ headless: true });
try {
  for (const [id, css] of Object.entries(VAR)) {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    try {
      const page = await ctx.newPage();
      await page.setContent(`<!doctype html><style>${css}.r{height:30px;margin:4px;background:#88c}</style><div class=r id=a style="view-transition-name:r1">a</div><p id=p>x</p>`);
      const r = await Promise.race([page.evaluate(async () => {
        document.documentElement.setAttribute("data-m", "");
        const t = document.startViewTransition(() => { document.getElementById("a").textContent = "b"; document.getElementById("a").style.width = "50%"; });
        await t.ready;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const out = document.getAnimations().filter((a) => a.effect?.pseudoElement).map((a) => `${a.animationName}${a.effect.pseudoElement} ${a.effect.getComputedTiming().duration} ${a.playState}`);
        const cs = getComputedStyle(document.documentElement, "::view-transition-old(r1)");
        const gs = getComputedStyle(document.documentElement, "::view-transition-group(r1)");
        const res = { anims: out, old: [cs.animationName, cs.animationDuration, cs.animationFillMode, cs.opacity, cs.mixBlendMode], group: [gs.animationName, gs.animationDuration] };
        await t.finished;
        return res;
      }), sleep(4000).then(() => "timeout")]);
      console.log(id, JSON.stringify(r));
    } finally { await bounded(ctx.close()); }
  }
} finally { await bounded(browser.close()); process.exit(0); }
