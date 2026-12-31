// node look.mjs: one picture of each page the owner is pointed to, in the headless shell on Metal; one browser, a context a page.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const b = await pw.chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
try { for (const [n, u, scheme] of [["dock", "http://localhost:5618/dock/nav", "light"], ["warm-dark", "http://localhost:5619/", "dark"], ["warm-light", "http://localhost:5619/", "light"], ["warm-today", "http://localhost:5619/today/", "light"], ["toggle", "http://localhost:5620/", "light"], ["grounds", "http://localhost:5621/", "light"]]) {
  const c = await b.newContext({ viewport: { width: 1280, height: 860 }, colorScheme: scheme }), p = await c.newPage(), e = [];
  p.on("pageerror", (x) => e.push(x.message)); p.on("console", (m) => m.type() === "error" && e.push(m.text()));
  try { await p.goto(u, { waitUntil: "load", timeout: 30000 }); await p.waitForTimeout(1800); await p.screenshot({ path: `${n}.png` });
    const f = p.getByPlaceholder("Find a district").first(); if (n.startsWith("warm") && await f.count()) { await f.scrollIntoViewIfNeeded(); await f.focus(); await p.waitForTimeout(500); const r = await f.evaluate((x) => { const q = (x.closest(".command") ?? x).getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width }; }); await p.screenshot({ path: `${n}-field.png`, clip: { x: Math.max(0, r.x - 20), y: Math.max(0, r.y - 20), width: Math.min(560, r.w + 40), height: 190 } }); }
    console.log(n, "ok", e.length ? e.slice(0, 2).join(" | ") : "no errors");
  } catch (x) { console.log(n, "FAILED", x.message.split("\n")[0]); } finally { await c.close(); }
} } finally { await b.close(); }
