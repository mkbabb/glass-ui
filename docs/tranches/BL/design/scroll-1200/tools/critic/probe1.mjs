// The critic's round 1 probe on the lane's cure build. node probe1.mjs chromium|webkit
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";
const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json");
const pw = require("playwright"), { PNG } = require("pngjs");
const F = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200";
const server = await serve(`${F}/trees/dist-cure`), base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await pw[process.argv[2]].launch({ headless: true });
  const cell = async (q, fn) => { const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 1 }); try { const p = await ctx.newPage(); await p.goto(`${base}/?${q}&scheme=light`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 30000 }); return await fn(p); } finally { await ctx.close(); } };
  // 1: speedtest's own nesting under its letter: a Card that clips, a port of 100% height
  for (const fix of [false, true]) console.log("survey", fix ? "with margin 0" : "as the letter says", JSON.stringify(await cell("c=fade&which=x", async (p) => {
    await p.evaluate((fix) => {
      document.body.insertAdjacentHTML("beforeend", `<div id=probe style="position:fixed;inset:0;background:#fff;z-index:9999"><section id=card style="position:absolute;left:100px;top:100px;width:400px;height:400px;display:flex;flex-direction:column;overflow:hidden;background:#fff"><div id=port class="fading-scroll fading-scroll--y card-scroll-host" data-fade-axis=y data-fade-end style="display:flex;flex-direction:column;height:100%;min-height:0;width:100%;${fix ? "margin-block:0;box-sizing:border-box" : ""}"><div style="flex:none;height:1500px;background:#141414"></div></div></section></div>`);
      document.getElementById("port").scrollTop = 300;
    }, fix);
    await p.waitForTimeout(200);
    const png = PNG.sync.read(await p.screenshot({ clip: { x: 200, y: 460, width: 1, height: 50 } }));
    return { ...(await p.evaluate(() => { const a = document.getElementById("port"), r = a.getBoundingClientRect(), c = document.getElementById("card").getBoundingClientRect(); return { portBottom: r.bottom, cardBottom: c.bottom, animations: a.getAnimations().map((x) => x.animationName) }; })), greyAtFoot: [380, 385, 390, 395, 399].map((y) => png.data[(100 + y - 460) * 4]) };
  })));
  // 2: a Command list whose site sets its own padding (atlas's 4 / 8 px; and none)
  for (const pad of ["12px", "0.25rem 0.5rem 0.5rem", "0"]) console.log("command list, padding", pad, JSON.stringify(await cell("c=fade&which=x", async (p) => {
    await p.evaluate((pad) => document.body.insertAdjacentHTML("beforeend", `<div style="position:fixed;inset:0;background:#fff;z-index:9999"><div id=list class="command__list fading-scroll fading-scroll--y" style="position:absolute;left:100px;top:100px;width:300px;height:200px;padding:${pad}"><div style="height:900px;background:#141414"></div></div></div>`), pad);
    await p.waitForTimeout(150);
    const png = PNG.sync.read(await p.screenshot({ clip: { x: 200, y: 100, width: 1, height: 20 } }));
    return [0, 2, 4, 6, 8, 10, 12, 14].map((y) => png.data[y * 4]);
  })));
  // 3: the bar beside the top: small moves about 8 px, never a turn of 8 px
  for (const [n, ys] of [["9/7 jitter", [4, 13, 7, 9, 7, 9, 7, 9]], ["13/6", [4, 13, 6, 12, 6, 12]]]) console.log("bar", n, JSON.stringify(await cell("c=bar", async (p) => p.evaluate(async (ys) => {
    const port = document.querySelector("[data-testid=port]"), bar = document.querySelector("[data-testid=bar]"), log = [];
    const o = new MutationObserver((l) => l.forEach(() => log.push([port.scrollTop, bar.hasAttribute("data-collapsed")]))); o.observe(bar, { attributes: true });
    for (const y of ys) { port.scrollTop = y; await new Promise((r) => setTimeout(r, 80)); }
    return { writes: log.length, log };
  }, ys))));
} finally { await browser?.close(); server.close(); }
