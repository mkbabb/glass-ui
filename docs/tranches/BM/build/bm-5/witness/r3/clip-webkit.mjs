import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
for (const eng of [chromium, webkit]) {
  const browser = await eng.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 400, height: 400 } });
    await page.goto("file://" + new URL("./clip.html", import.meta.url).pathname);
    await page.waitForSelector("body[data-ready]", { state: "attached" });
    const png = (await page.screenshot()).toString("base64");
    const r = await page.evaluate(({ png }) => new Promise((ok) => { const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0); const at = (px, py) => [...x.getImageData(px, py, 1, 1).data].slice(0, 3).join(","); ok({ a: at(45, 60), b: at(45, 130), c: at(45, 200), d: at(45, 260), cs: getComputedStyle(document.getElementById("a")).maskClip, wk: getComputedStyle(document.getElementById("b")).webkitMaskClip }); }; img.src = "data:image/png;base64," + png; }), { png });
    console.log(eng.name(), JSON.stringify(r));
  } finally { await browser.close(); }
}
