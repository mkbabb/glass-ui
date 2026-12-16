import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
for (const eng of process.argv[2] === "both" ? [chromium, webkit] : [process.argv[2] === "webkit" ? webkit : chromium]) {
  const browser = await eng.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 600, height: 500 } });
    await page.goto("file://" + new URL("./tf.html", import.meta.url).pathname);
    await page.waitForSelector("body[data-ready]");
    await page.waitForTimeout(100);
    const sup = await page.evaluate(() => [CSS.supports("anchor-name: --a"), CSS.supports("mask-clip: no-clip"), CSS.supports("position-visibility: always")]);
    console.log(eng.name(), "supports", sup, "static", JSON.stringify(await page.evaluate(() => window.read())));
    // a translate transition on w4: sample rAF
    const frames = await page.evaluate(() => new Promise((ok) => { const out = []; const t0 = performance.now(); document.getElementById("w4").style.translate = "0 -40px"; const f = (now) => { out.push(window.read()[3]); if (now - t0 < 700) requestAnimationFrame(f); else ok(out); }; requestAnimationFrame(f); }));
    console.log(eng.name(), "transition", JSON.stringify(frames.filter((_, i) => i % 6 === 0)));
    await page.close();
  } finally { await browser.close(); }
}
