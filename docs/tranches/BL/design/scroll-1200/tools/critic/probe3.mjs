// atlas's own list padding (DockSearchPalette.vue:287) on the cure's Command, at rest. node probe3.mjs <engine>
import { createRequire } from "node:module";
import { serve } from "../serve.mjs";
const require = createRequire("/Users/mkbabb/Programming/.glass-release-1140/node_modules/playwright/package.json");
const pw = require("playwright"), { PNG } = require("pngjs");
const F = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200";
for (const d of ["cure", "base"]) {
  const server = await serve(`${F}/trees/dist-${d}`), base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await pw[process.argv[2]].launch({ headless: true });
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 844 }, reducedMotion: "reduce" });
    const p = await ctx.newPage(); await p.goto(`${base}/containers/command`); await p.waitForTimeout(1200);
    const list = p.locator(".command__list").first(); await list.waitFor({ timeout: 5000 });
    for (const pad of ["", "0.25rem 0.5rem 0.5rem", "0"]) {
      const box = await list.evaluate((el, pad) => { el.style.padding = pad; el.innerHTML = '<div style="flex:none;height:900px;background:#d00"></div>'; el.scrollTop = 0; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, fade: getComputedStyle(el).getPropertyValue("--fade-start"), pad: getComputedStyle(el).paddingTop }; }, pad);
      await p.waitForTimeout(300);
      const png = PNG.sync.read(await p.screenshot({ clip: { x: Math.round(box.x + box.w / 2), y: Math.round(box.y), width: 1, height: 24 } }));
      console.log(d, "padding", pad || "own", JSON.stringify(box), "green channel down from the top:", [0, 2, 4, 5, 6, 8, 10, 12, 14, 18].map((y) => png.data[y * 4 + 1]).join(" "));
    }
    await ctx.close();
  } finally { await browser?.close(); server.close(); }
}
