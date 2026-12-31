// node film.mjs: every frame the browser paints while a dock or its panel opens and closes (CDP screencast), as PNGs and a log.
import { createRequire } from "node:module"; import { mkdirSync, writeFileSync, rmSync } from "node:fs";
const pw = createRequire("/Users/mkbabb/Programming/.glass-release-1140/package.json")("@playwright/test");
const b = await pw.chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const only = process.argv.slice(2);
const cells = [
  ["grow-dark", "http://localhost:5622/", "dark", "menu"], ["grow-light", "http://localhost:5622/", "light", "menu"], ["newdock-menu", "http://localhost:5622/new-dock/", "dark", "menu"],
  ["rail-old", "http://localhost:5618/dock/nav", "dark", "rail"], ["rail-new", "http://localhost:5623/dock/nav", "dark", "rail"], ["bottom", "http://localhost:5623/dock/nav", "light", "bottom"],
];
try { for (const [n, u, scheme, kind] of cells) { if (only.length && !only.includes(n)) continue;
  const c = await b.newContext({ viewport: { width: 1200, height: 860 }, colorScheme: scheme }), p = await c.newPage();
  try { await p.goto(u, { waitUntil: "load", timeout: 30000 }); await p.waitForTimeout(1500);
    const dir = `film/${n}`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
    const cdp = await c.newCDPSession(p), f = []; let tag = "rest";
    cdp.on("Page.screencastFrame", (e) => { f.push([tag, e.metadata.timestamp, e.data]); cdp.send("Page.screencastFrameAck", { sessionId: e.sessionId }).catch(() => {}); });
    await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 }); await p.waitForTimeout(200);
    if (kind === "menu") { const m = p.getByRole("button", { name: /^menu/i }).first(); tag = "open"; await m.click(); await p.waitForTimeout(900); tag = "close"; await p.keyboard.press("Escape"); await p.waitForTimeout(900); }
    else { const d = kind === "rail" ? p.getByTestId("sidebar-dock-collapsible") : p.locator(".glass-dock").last(); const r = await d.boundingBox(); console.log(n, JSON.stringify(r));
      tag = "leave"; await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(500); await p.mouse.move(700, 430); await p.waitForTimeout(2200); tag = "enter"; const q = await d.boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.waitForTimeout(1100); }
    await cdp.send("Page.stopScreencast"); f.forEach(([t, s, d], i) => writeFileSync(`${dir}/${String(i).padStart(3, "0")}-${t}-${Math.round((s - f[0][1]) * 1000)}.png`, Buffer.from(d, "base64"))); console.log(n, f.length, "frames");
  } catch (x) { console.log(n, "FAILED", x.message.split("\n")[0]); } finally { await c.close(); } }
} finally { await b.close(); }
