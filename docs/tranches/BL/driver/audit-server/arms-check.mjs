// node arms-check.mjs <port>: opens the dock pages by address and names errors, the glass in force and a picture.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const port = process.argv[2], b = await pw.chromium.launch();
try {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(); let e = [];
  p.on("pageerror", (x) => e.push(String(x).slice(0, 120))); p.on("response", (r) => r.status() >= 400 && e.push(r.status() + " " + r.url()));
  for (const x of ["nav?glass=frosted&mark=full&tone=sea&behind=text", "nav?glass=firm&behind=text", "capsule?glass=frosted&mark=soft&tone=none&behind=picture", "canvas-tools?glass=frosted", "rail", "chrome", "dials", "transport", "pager", "action-row", "figure-tools"]) {
    e = []; await p.goto(`http://localhost:${port}/dock/${x}`); await p.waitForTimeout(700);
    console.log(x, await p.evaluate(() => [document.documentElement.dataset.dockGlass, document.documentElement.dataset.dockMark, document.querySelectorAll(".glass-dock").length + " docks"].join(" ")), e.length ? e.slice(0, 2) : "ok");
    if (x.startsWith("nav?glass=frosted")) await p.screenshot({ path: "logs/frosted.png" });
  }
  await c.close();
} finally { await b.close(); }
