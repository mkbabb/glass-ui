// Round 2 critic's probe. node probe.mjs <dist> chromium|webkit
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";
const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json");
const pw = require("playwright"), { PNG } = require("pngjs");
const F = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200";
const server = await serve(`${F}/trees/${process.argv[2]}`), base = `http://127.0.0.1:${server.address().port}`;
let browser;
const box = (inner, style = "") => `<div id=probe style="position:fixed;inset:0;background:#fff;z-index:9999"><div id=host style="position:absolute;left:100px;top:100px;width:300px;${style}">${inner}</div></div>`;
try {
  browser = await pw[process.argv[3]].launch({ headless: true });
  const cell = async (name, fn) => { const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 1 }); try { const p = await ctx.newPage(); await p.goto(`${base}/?c=fade&which=x&scheme=light`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 }); console.log(name, JSON.stringify(await fn(p))); } finally { await ctx.close(); } };
  const row = async (p, x, y, n) => { const g = PNG.sync.read(await p.screenshot({ clip: { x, y, width: n, height: 1 } })); return Array.from({ length: n }, (_, i) => g.data[i * 4]); };
  // A strip that brings the chosen tile to its nearest edge by rectangles, as value.js's specimen strip does.
  for (const pick of ["last", "first"]) await cell(`nearest edge, ${pick} tile`, async (p) => {
    const tiles = Array.from({ length: 12 }, (_, i) => `<i data-t=${i} style="flex:0 0 60px;height:60px;background:#141414"></i>`).join("");
    const r = await p.evaluate(async ([html, pick]) => {
      document.body.insertAdjacentHTML("beforeend", html);
      const port = document.getElementById("port"), el = port.querySelector(`[data-t="${pick === "last" ? 11 : 0}"]`);
      if (pick === "first") port.scrollLeft = 1e5;
      await new Promise((q) => setTimeout(q, 100));
      const pr = port.getBoundingClientRect(), er = el.getBoundingClientRect();
      port.scrollBy({ left: er.left < pr.left ? er.left - pr.left : er.right > pr.right ? er.right - pr.right : 0 });
      await new Promise((q) => setTimeout(q, 150));
      const e = el.getBoundingClientRect();
      return { left: e.left, right: e.right, scroll: port.scrollLeft, max: port.scrollWidth - port.clientWidth };
    }, [box(`<div id=port class="fading-scroll fading-scroll--x" data-fade-axis=x data-fade-start data-fade-end style="scrollbar-width:none"><div style="display:inline-flex;gap:8px">${tiles}</div></div>`), pick]);
    return { ...r, grey: (await row(p, Math.round(r.left), 130, 60)).filter((_, i) => i % 6 === 0 || i > 53) };
  });
  await cell("y port, width 100% and side padding of 16px", (p) => p.evaluate((html) => { document.body.insertAdjacentHTML("beforeend", html); const a = document.getElementById("port").getBoundingClientRect(), h = document.getElementById("host").getBoundingClientRect(); return { host: h.width, port: a.width, past: a.right - h.right, pageScroll: document.getElementById("host").scrollWidth }; }, box(`<div id=port class="fading-scroll fading-scroll--y w-full" data-fade-axis=y data-fade-start data-fade-end style="width:100%;padding-inline:16px;max-height:120px"><div style="height:600px;background:#141414"></div></div>`)));
  await cell("x port, height 48 and block padding of 8px", (p) => p.evaluate((html) => { document.body.insertAdjacentHTML("beforeend", html); return document.getElementById("port").getBoundingClientRect().height; }, box(`<div id=port class="fading-scroll fading-scroll--x" data-fade-axis=x data-fade-start data-fade-end style="height:48px;padding-block:8px;scrollbar-width:none"><div style="width:900px;height:20px"></div></div>`)));
  await cell("y port first in a space-y-4 column", (p) => p.evaluate((html) => { const s = document.createElement("style"); s.textContent = "@layer utilities{:where(.sy > :not(:last-child)){margin-block-start:0;margin-block-end:16px}}"; document.head.append(s); document.body.insertAdjacentHTML("beforeend", html); const h = document.getElementById("host").getBoundingClientRect().top; return { content: document.getElementById("c").getBoundingClientRect().top - h, next: document.getElementById("n").getBoundingClientRect().top - h }; }, box(`<div class=sy><div id=port class="fading-scroll fading-scroll--y" data-fade-axis=y data-fade-start data-fade-end style="max-height:120px"><div id=c style="height:600px;background:#141414"></div></div><p id=n style="margin:0">Next</p></div>`)));
} finally { await browser?.close(); server.close(); }
