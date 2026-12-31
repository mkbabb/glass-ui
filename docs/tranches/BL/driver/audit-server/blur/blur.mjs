// node blur.mjs: does a headless Chromium draw backdrop blur at 1, 2 and 3 pixels a point? Software and Metal lanes; a bare capsule, a masked one, and the lens lane's real dock.
// The reading: the steepest step between neighbouring pixels across a hard black and white edge seen through the glass (blurred: small).
import { createRequire } from "node:module"; import { writeFileSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const html = `<style>body{margin:0;background:repeating-linear-gradient(90deg,#000 0 40px,#fff 40px 80px);height:300px}
div{position:absolute;left:20px;width:340px;height:56px;border-radius:28px;background:rgb(255 251 246/.5);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
#b{top:20px}#m{top:100px;mask:linear-gradient(#000 0 0)}#f{top:180px;filter:drop-shadow(0 0 0 transparent)}</style><div id=b></div><div id=m></div><div id=f></div>`;
const step = async (p, buf, y, dpr) => p.evaluate(async ([d, y]) => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const s = i.width > 900 ? 3 : i.width > 500 ? 2 : 1; const r = x.getImageData(60 * s, y * s, 260 * s, 1).data; let m = 0; for (let k = 4; k < r.length; k += 4) m = Math.max(m, Math.abs(r[k] - r[k - 4])); return m; }, [buf.toString("base64"), y]);
for (const [lane, args] of [["software", []], ["metal", ["--use-angle=metal", "--enable-gpu"]]]) {
  const b = await pw.chromium.launch({ args });
  try { for (const dpr of [1, 2, 3]) {
    const c = await b.newContext({ viewport: { width: 390, height: 300 }, deviceScaleFactor: dpr }), p = await c.newPage();
    await p.setContent(html); await p.waitForTimeout(300); const s = await p.screenshot(); if (dpr === 2) writeFileSync(`blur-${lane}-2.png`, s);
    console.log(lane, "x" + dpr, "bare", await step(p, s, 48, dpr), "masked", await step(p, s, 128, dpr), "filtered", await step(p, s, 208, dpr)); await c.close();
  } } finally { await b.close(); }
}
