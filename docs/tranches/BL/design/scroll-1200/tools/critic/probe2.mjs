// Does the feather a Command list and a Select viewport set reach the mask, on the cure and on the base? node probe2.mjs <engine> <dist label>
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";
const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json");
const pw = require("playwright"), { PNG } = require("pngjs");
const F = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200";
const server = await serve(`${F}/trees/dist-${process.argv[3]}`), base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await pw[process.argv[2]].launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 800 } });
  const p = await ctx.newPage(); await p.goto(`${base}/?c=fade&which=x&scheme=light`); await p.waitForFunction(() => window.__ready === true);
  for (const [cls, slot, pad] of [["command__list", "command-list", ""], ["command__list", "command-list", "padding:0.25rem 0.5rem 0.5rem"], ["command__list", "command-list", "padding:0"], ["", "select-viewport", ""]]) for (const top of [0, 300]) {
    await p.evaluate(([cls, slot, pad]) => { document.getElementById("z")?.remove(); document.body.insertAdjacentHTML("beforeend", `<div id=z style="position:fixed;inset:0;background:#fff;z-index:9999"><div class="glass-select-content select-content" data-slot="select-content"><div id=list data-slot="${slot}" data-fade-start data-fade-end class="${cls} fading-scroll fading-scroll--y" style="position:absolute;left:100px;top:100px;width:300px;height:200px;${pad}"><div style="height:900px;background:#141414"></div></div></div></div>`); }, [cls, slot, pad]);
    if (process.argv[3] === "cure") await p.evaluate(() => { const l = document.getElementById("list"); l.removeAttribute("data-fade-start"); l.removeAttribute("data-fade-end"); });
    await p.evaluate((t) => (document.getElementById("list").scrollTop = t), top); await p.waitForTimeout(150);
    const png = PNG.sync.read(await p.screenshot({ clip: { x: 200, y: 100, width: 1, height: 20 } }));
    console.log(slot, pad || "own pad", "scrolled", top, [0, 2, 4, 6, 8, 10, 12, 16].map((y) => png.data[y * 4]).join(" "), JSON.stringify(await p.evaluate(() => { const c = getComputedStyle(document.getElementById("list")); return [c.paddingTop, c.getPropertyValue("--fade-start"), c.getPropertyValue("--overlay-pad"), c.maskImage.slice(0, 120)]; })));
  }
  await ctx.close();
} finally { await browser?.close(); server.close(); }
