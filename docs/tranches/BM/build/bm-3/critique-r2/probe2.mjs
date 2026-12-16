// probe2.mjs <chromium|webkit> <out.json>: round 2's critic probe, read-only on the lane's
// builds. One browser for the run, a new context per cell, every context, the browser and the
// server closed in `finally`.
//   player-after-finish (cure): a release that has settled, then retarget() and stop() on its
//     playback, the way a caller holding the playback would after the glide ends.
//   player-same-place (cure): a settle whose start is its rest, at no speed.
//   kf-swap (base, cure): keyframes.js's demo swap under Reduce Motion, rebuilt from its
//     origin/master code: a native view transition typed `kf-page`, its new page held at 0 by
//     an unlayered rule, faded in by WAAPI over 160 ms on --ease-out at `ready`. Each frame
//     reads the old and new pictures' opacity and blend mode.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, normalize } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, OUT] = process.argv.slice(2);
const cssOf = (label) => readdirSync(`${L}/builds/demo-${label}/assets`).filter((f) => /^index-.*\.css$/.test(f)).map((f) => `/builds/demo-${label}/assets/${f}`);
const playerPage = () => `<!doctype html><html><head><meta charset="utf-8">${cssOf("cure").map((h) => `<link rel="stylesheet" href="${h}">`).join("")}<script src="/proof/out/player-cure.js"></script>
<style>body{margin:0}#b{position:absolute;left:40px;top:80px;width:40px;height:40px;background:#888}</style></head><body><div id="b"></div></body></html>`;
const kfPage = (label) => `<!doctype html><html><head><meta charset="utf-8">${cssOf(label).map((h) => `<link rel="stylesheet" href="${h}">`).join("")}
<style>html,body{margin:0;background:rgb(128,128,128)}main{padding:40px;font:24px sans-serif}
@media (prefers-reduced-motion: reduce){:root:active-view-transition-type(kf-page)::view-transition-new(root){opacity:0}}</style></head>
<body><main>Shared page content</main></body></html>`;
const server = createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/player.html") { res.writeHead(200, { "content-type": "text/html" }); return res.end(playerPage()); }
  const kf = /^\/kf-(base|cure)\.html$/.exec(url.pathname);
  if (kf) { res.writeHead(200, { "content-type": "text/html" }); return res.end(kfPage(kf[1])); }
  const p = normalize(join(L, decodeURIComponent(url.pathname)));
  if (!p.startsWith(L) || !existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": p.endsWith(".css") ? "text/css" : p.endsWith(".js") ? "text/javascript" : "application/octet-stream" });
  res.end(readFileSync(p));
});
const out = { engine: ENGINE, cells: [] };
let browser;
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = `http://127.0.0.1:${server.address().port}`;
async function cell(name, opts, fn) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const r = await fn(page);
    out.cells.push({ name, ...r, errors });
  } catch (e) {
    out.cells.push({ name, failed: String(e).slice(0, 300) });
  } finally {
    await context.close();
  }
}
try {
  browser = await pw[ENGINE].launch({ headless: true });
  await cell("player-after-finish", { reducedMotion: "no-preference" }, async (page) => {
    await page.goto(`${origin}/player.html`);
    return page.evaluate(async () => {
      const b = document.getElementById("b");
      const run = window.playSpring(b, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 0, to: 240, velocity: 0 });
      await run.animation.finished.catch(() => {});
      await new Promise((r) => setTimeout(r, 80));
      const settled = { inline: b.style.translate, drawn: getComputedStyle(b).translate, state: run.state(), playState: run.animation.playState };
      const next = run.retarget(100);
      const first = next.animation.effect.getKeyframes()[0];
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const afterRetarget = { firstKeyframe: first.translate, drawnTwoFramesOn: getComputedStyle(b).translate, nextState: next.state() };
      next.animation.cancel();
      b.style.translate = "240px 0";
      const run2 = window.playSpring(b, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 240, to: 0, velocity: 0 });
      await run2.animation.finished.catch(() => {});
      await new Promise((r) => setTimeout(r, 50));
      const beforeStop = b.style.translate;
      let stopError = null;
      try { run2.stop(); } catch (e) { stopError = String(e); }
      return { settled, afterRetarget, stop: { beforeStop, afterStop: b.style.translate, stopError } };
    });
  });
  await cell("player-same-place", { reducedMotion: "no-preference" }, async (page) => {
    await page.goto(`${origin}/player.html`);
    return page.evaluate(async () => {
      const b = document.getElementById("b");
      try {
        const run = window.playSpring(b, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from: 240, to: 240, velocity: 0 });
        const frames = run.animation.effect.getKeyframes().length;
        const duration = run.animation.effect.getTiming().duration;
        await run.animation.finished.catch(() => {});
        await new Promise((r) => setTimeout(r, 30));
        return { frames, duration, inline: b.style.translate };
      } catch (e) { return { threw: String(e).slice(0, 200) }; }
    });
  });
  for (const label of ["base", "cure"]) {
    await cell(`kf-swap-${label}`, { reducedMotion: "reduce" }, async (page) => {
      await page.goto(`${origin}/kf-${label}.html`);
      await page.waitForTimeout(200);
      return page.evaluate(async () => {
        const html = document.documentElement;
        if (typeof document.startViewTransition !== "function") return { noApi: true };
        const rows = [];
        let t0 = null;
        const vt = document.startViewTransition({ update: () => { document.querySelector("main").dataset.n = "2"; }, types: ["kf-page"] });
        await vt.ready.catch(() => {});
        const ease = getComputedStyle(html).getPropertyValue("--ease-out").trim() || "ease-out";
        html.animate([{ opacity: 0 }, { opacity: 1 }], { pseudoElement: "::view-transition-new(root)", duration: 160, easing: ease, fill: "both" });
        const read = (pe) => { const s = getComputedStyle(html, pe); return { o: Number(s.opacity), blend: s.mixBlendMode }; };
        await new Promise((done) => {
          const step = (now) => {
            t0 ??= now;
            if (!html.matches(":active-view-transition") || now - t0 > 600) return done();
            const o = read("::view-transition-old(root)"), n = read("::view-transition-new(root)");
            rows.push({ t: Math.round(now - t0), old: o.o, new: n.o, oldBlend: o.blend, newBlend: n.blend, sum: Number((o.o + n.o).toFixed(3)) });
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        await vt.finished.catch(() => {});
        const anims = [];
        return { ease, frames: rows.length, maxSum: Math.max(...rows.map((r) => r.sum)), minSum: Math.min(...rows.map((r) => r.sum)), rows };
      });
    });
  }
} finally {
  if (browser) await browser.close();
  server.close();
  writeFileSync(OUT, JSON.stringify(out, null, 1));
}
