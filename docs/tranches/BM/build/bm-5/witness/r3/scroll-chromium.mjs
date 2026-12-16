import { chromium } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
const browser = await chromium.launch({ headless: true });
const res = {};
try {
  for (const variant of (process.argv[2]||"anchored,js,loop,anchored&busy=1,js&busy=1,loop&busy=1,loop&doc=1,loop&doc=1&busy=1").split(",")) {
    const ctx = await browser.newContext({ viewport: { width: 500, height: 700 } });
    const page = await ctx.newPage();
    const dec = await ctx.newPage();
    try {
      await page.goto("file://" + new URL("./scroll.html", import.meta.url).pathname + "?mode=" + variant);
      await page.waitForSelector("body[data-ready]");
      await page.waitForTimeout(300);
      const cdp = await ctx.newCDPSession(page);
      const frames = [];
      cdp.on("Page.screencastFrame", async (f) => { frames.push(f.data); try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch {} });
      await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
      await page.waitForTimeout(200);
      await cdp.send("Input.synthesizeScrollGesture", { x: 250, y: 400, yDistance: -1400, speed: 1400, gestureSourceType: "mouse" });
      await page.waitForTimeout(300);
      await cdp.send("Page.stopScreencast");
      // decode each frame: in column x=100, first row of green bar and first row of blue body
      const gaps = [];
      for (const data of frames) {
        const g = await dec.evaluate((png) => new Promise((ok) => { const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0); const d = x.getImageData(100, 0, 1, img.height).data; let gy = -1, by = -1; for (let y = 0; y < img.height; y++) { const [r, gg, b] = [d[y*4], d[y*4+1], d[y*4+2]]; if (gy < 0 && gg > 120 && r < 60 && b < 60) gy = y; if (by < 0 && b > 150 && r < 80 && gg < 80) by = y; } ok([gy, by, img.height]); }; img.src = "data:image/png;base64," + png; }), data);
        if (g[0] >= 0 && g[1] >= 0) gaps.push(g[1] - g[0]);
      }
      const set = [...new Set(gaps)];
      const inpage = await page.evaluate(() => { const g = window.__gaps; return [g.length, [...new Set(g)].slice(0, 10)]; });
      res[variant] = { inpage, frames: frames.length, measured: gaps.length, min: Math.min(...gaps), max: Math.max(...gaps), distinct: set.slice(0, 12) };
      console.log(variant, JSON.stringify(res[variant]));
    } finally { await ctx.close(); }
  }
} finally { await browser.close(); }
