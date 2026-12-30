// node liquid-check.mjs <port>: each dock page and the tabs page by address, errors named; pictures of the nav dock at three glass steps, light and dark, 1280 and 390.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const port = process.argv[2], steps = process.argv[3].split(","), b = await pw.chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
try {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(); let e = [];
  p.on("pageerror", (x) => e.push(String(x).slice(0, 120))); p.on("response", (r) => r.status() >= 400 && e.push(r.status() + " " + r.url()));
  for (const x of ["nav", "capsule", "canvas-tools", "rail", "chrome", "dials", "transport", "pager", "action-row", "figure-tools", "corner-controls", "../navigation/tabs"]) {
    e = []; await p.goto(`http://localhost:${port}/dock/${x}`); await p.waitForTimeout(600);
    console.log(x, await p.evaluate(() => document.querySelectorAll(".glass-dock").length + " docks " + document.body.innerText.length), e.length ? e.slice(0, 2) : "ok");
  }
  await c.close();
  for (const [scheme, w] of [["light", 1280], ["dark", 1280], ["light", 390], ["dark", 390]]) {
    const k = await b.newContext({ viewport: { width: w, height: 760 }, colorScheme: scheme, deviceScaleFactor: 1 }), q = await k.newPage();
    for (const s of w > 400 ? steps : [steps[1]]) { await q.goto(`http://localhost:${port}/dock/nav?glass=${s}&tone=sea&behind=${scheme === "light" ? "text" : "picture"}`); await q.waitForTimeout(900); await q.screenshot({ path: `logs/liquid-${scheme}-${w}-${s}.png` }); }
    await k.close();
  }
} finally { await b.close(); }
