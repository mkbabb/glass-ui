// probe2-near.mjs <out.json>: the settle player (the lane's round-2 bundle) released at or
// near its rest with a speed, in headless Chromium: the keyframes it plays, their length and
// how far the body travels past its rest. One browser, one context, closed in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [OUT] = process.argv.slice(2);
const server = createServer((req, res) => {
  if (req.url === "/p.js") { res.writeHead(200, { "content-type": "text/javascript" }); return res.end(readFileSync(`${L}/proof/out/player-cure.js`)); }
  res.writeHead(200, { "content-type": "text/html" });
  res.end(`<!doctype html><html><head><script src="/p.js"></script></head><body><div id="b" style="width:40px;height:40px;background:#888"></div></body></html>`);
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
let browser; const out = {};
try {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ reducedMotion: "no-preference" });
  try {
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    out.cases = await page.evaluate(() => {
      const b = document.getElementById("b");
      const cases = [[240, 240, 900], [239.8, 240, 900], [239.8, 240, -900], [238, 240, 1500], [0, 240, 0], [0.4, 0, 0]];
      return cases.map(([from, to, velocity]) => {
        const run = window.playSpring(b, { property: "translate", format: (v) => `${v}px 0`, row: "dock", from, to, velocity });
        const kf = run.animation.effect.getKeyframes().map((k) => parseFloat(k.translate));
        const r = { from, to, velocity, frames: kf.length, ms: Math.round(run.animation.effect.getTiming().duration), farthestPastRest: Math.max(...kf.map((x) => Math.abs(x - to))) };
        run.animation.cancel();
        return r;
      });
    });
  } finally { await context.close(); }
} finally {
  if (browser) await browser.close();
  server.close();
  writeFileSync(OUT, JSON.stringify(out, null, 1));
}
