// probe2-pixel.mjs <chromium|webkit> <out.json>: keyframes.js's reduced swap (as probe2.mjs
// builds it) held at 55 ms into the transition, on the base and the cure, and the drawn
// background read from a 4 x 4 screenshot of the page's own grey (128). One browser, a context
// per cell, all closed in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, normalize } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, OUT] = process.argv.slice(2);
const cssOf = (label) => readdirSync(`${L}/builds/demo-${label}/assets`).filter((f) => /^index-.*\.css$/.test(f)).map((f) => `/builds/demo-${label}/assets/${f}`);
const kfPage = (label) => `<!doctype html><html><head><meta charset="utf-8">${cssOf(label).map((h) => `<link rel="stylesheet" href="${h}">`).join("")}
<style>html,body{margin:0;background:rgb(128,128,128)}main{padding:40px;font:24px sans-serif}
@media (prefers-reduced-motion: reduce){:root:active-view-transition-type(kf-page)::view-transition-new(root){opacity:0}}</style></head>
<body><main>Shared page content</main></body></html>`;
const server = createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const kf = /^\/kf-(base|cure)\.html$/.exec(url.pathname);
  if (kf) { res.writeHead(200, { "content-type": "text/html" }); return res.end(kfPage(kf[1])); }
  const p = normalize(join(L, decodeURIComponent(url.pathname)));
  if (!p.startsWith(L) || !existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": p.endsWith(".css") ? "text/css" : "application/octet-stream" });
  res.end(readFileSync(p));
});
const out = { engine: ENGINE, cells: [] };
let browser;
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const origin = `http://127.0.0.1:${server.address().port}`;
try {
  browser = await pw[ENGINE].launch({ headless: true });
  for (const label of ["base", "cure"]) {
    const context = await browser.newContext({ viewport: { width: 800, height: 600 }, reducedMotion: "reduce" });
    try {
      const page = await context.newPage();
      await page.goto(`${origin}/kf-${label}.html`);
      await page.waitForTimeout(150);
      const rest = PNG.sync.read(await page.screenshot({ clip: { x: 700, y: 500, width: 4, height: 4 } })).data.slice(0, 3);
      const held = await page.evaluate(async () => {
        const html = document.documentElement;
        const vt = document.startViewTransition({ update: () => { document.querySelector("main").dataset.n = "2"; }, types: ["kf-page"] });
        await vt.ready;
        const ease = getComputedStyle(html).getPropertyValue("--ease-out").trim() || "ease-out";
        html.animate([{ opacity: 0 }, { opacity: 1 }], { pseudoElement: "::view-transition-new(root)", duration: 160, easing: ease, fill: "both" });
        const anims = document.getAnimations().filter((a) => (a.effect?.pseudoElement ?? "").startsWith("::view-transition"));
        for (const a of anims) { a.pause(); a.currentTime = 55; }
        const o = getComputedStyle(html, "::view-transition-old(root)"), n = getComputedStyle(html, "::view-transition-new(root)");
        return { anims: anims.length, old: Number(o.opacity), new: Number(n.opacity), blend: o.mixBlendMode };
      });
      await page.waitForTimeout(60);
      const mid = PNG.sync.read(await page.screenshot({ clip: { x: 700, y: 500, width: 4, height: 4 } })).data.slice(0, 3);
      out.cells.push({ label, rest: [...rest], at55ms: [...mid], held });
    } finally {
      await context.close();
    }
  }
} catch (e) {
  out.failed = String(e).slice(0, 300);
} finally {
  if (browser) await browser.close();
  server.close();
  writeFileSync(OUT, JSON.stringify(out, null, 1));
}
