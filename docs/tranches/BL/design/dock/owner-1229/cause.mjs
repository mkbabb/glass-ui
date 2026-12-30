// node cause.mjs: on 11.4.1 (5613, dark), reads the button's outer band and the dock beside it with each layer switched off in turn.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const b = await pw.chromium.launch();
try {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "dark", deviceScaleFactor: 2, reducedMotion: "reduce" });
  const p = await c.newPage(); await p.goto("http://localhost:5613/dock/canvas-tools"); await p.waitForTimeout(1500);
  const s = p.locator("main .glass-dock .dock-icon-button[data-active]").last();
  console.log(await s.evaluate((e) => { const q = getComputedStyle(e); return JSON.stringify({ backdrop: q.backdropFilter, clip: q.backgroundClip, pad: q.padding, box: e.offsetWidth }); }));
  const q = await s.boundingBox(); const cx = q.x + q.width / 2, cy = q.y + q.height / 2;
  const px = async () => { const buf = await p.screenshot({ clip: { x: cx - 30, y: cy - 30, width: 60, height: 60 } });
    return p.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); const k = document.createElement("canvas"); k.width = k.height = 120; const g = k.getContext("2d"); g.drawImage(i, 0, 0);
      // radius in css px, averaged over 8 directions
      const at = (r) => { const m = [0, 0, 0]; for (let a = 0; a < 8; a++) { const d = g.getImageData(Math.round(60 + 2 * r * Math.cos(a * Math.PI / 4)), Math.round(60 + 2 * r * Math.sin(a * Math.PI / 4)), 1, 1).data; for (let j = 0; j < 3; j++) m[j] += d[j] / 8; } return m.map(Math.round).join(","); };
      return `fill r14: ${at(14)}  band r18: ${at(18)}  dock r23: ${at(23)}`; }, "data:image/png;base64," + buf.toString("base64")); };
  console.log("as is           ", await px());
  for (const [n, css] of [["no backdrop    ", "backdrop-filter:none!important"], ["no fill        ", "background:none!important"], ["no shadow      ", "box-shadow:none!important"], ["fill to the edge", "background-clip:border-box!important"]]) {
    const t = await p.addStyleTag({ content: `.glass-dock .dock-icon-button[data-active]{${css}}` }); await p.waitForTimeout(400); console.log(n, await px()); await t.evaluate((e) => e.remove()); await p.waitForTimeout(250); }
  const t = await p.addStyleTag({ content: ".glass-dock .dock-icon-button[data-active]::before{display:none!important}" }); await p.waitForTimeout(400); console.log("no ::before     ", await px()); await t.evaluate((e) => e.remove());
  await c.close();
} finally { await b.close(); }
