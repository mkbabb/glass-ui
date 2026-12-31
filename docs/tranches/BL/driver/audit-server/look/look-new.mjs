// node look-new.mjs: the growing menu open and part-way, and the rail; one browser, a context a page.
import { createRequire } from "node:module";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const b = await pw.chromium.launch({ args: ["--use-angle=metal", "--enable-gpu"] });
try { for (const [n, u, w, h, scheme] of [["grow-1440", "http://localhost:5622/", 1440, 900, "dark"], ["grow-390", "http://localhost:5622/", 390, 844, "light"], ["still", "http://localhost:5623/dock/nav", 1440, 900, "dark"]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, colorScheme: scheme }), p = await c.newPage(), e = [];
  p.on("pageerror", (x) => e.push(x.message)); p.on("console", (m) => m.type() === "error" && e.push(m.text()));
  try { await p.goto(u, { waitUntil: "load", timeout: 30000 }); await p.waitForTimeout(1800); await p.screenshot({ path: `${n}.png` });
    if (n.startsWith("grow")) { console.log(n, (await p.getByRole("button").evaluateAll((x) => x.map((y) => y.getAttribute("aria-label") || y.textContent.trim()))).slice(0, 30).join(" | "));
      const m = p.getByRole("button", { name: /^menu/i }).first(); if (await m.count()) { await m.click(); await p.waitForTimeout(900); await p.screenshot({ path: `${n}-open.png` }); } }
    console.log(n, "ok", e.length ? e.slice(0, 2).join(" | ") : "no errors");
  } catch (x) { console.log(n, "FAILED", x.message.split("\n")[0]); } finally { await c.close(); }
} } finally { await b.close(); }
