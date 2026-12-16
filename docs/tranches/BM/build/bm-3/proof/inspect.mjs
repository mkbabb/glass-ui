// inspect.mjs <label> <path>...: each page's buttons, overlay slots and stage, read once in
// headless Chromium, to set the witness's selectors. One browser, closed in finally.
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const ROOT = `/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/builds/demo-${process.argv[2]}`;
const server = createServer((req, res) => { let p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname))); if (!existsSync(p) || statSync(p).isDirectory()) p = join(ROOT, "index.html"); res.writeHead(200, { "content-type": { ".js": "text/javascript", ".css": "text/css", ".html": "text/html" }[extname(p)] ?? "application/octet-stream" }); res.end(readFileSync(p)); });
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
let browser;
try {
  browser = await chromium.launch({ headless: true });
  for (const path of process.argv.slice(3)) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(`http://127.0.0.1:${server.address().port}${path}`, { waitUntil: "load" });
    await p.waitForTimeout(1500);
    const r = await p.evaluate(() => ({
      buttons: [...document.querySelectorAll("button")].filter((b) => b.offsetParent).map((b) => (b.getAttribute("aria-label") || b.textContent || "").trim().slice(0, 30)).slice(0, 40),
      slots: [...new Set([...document.querySelectorAll("[data-slot]")].map((e) => e.getAttribute("data-slot")))].slice(0, 40),
      reveal: document.querySelectorAll(".glass-reveal").length,
      dock: document.querySelectorAll(".glass-dock").length,
      links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")).slice(0, 12),
    }));
    console.log(path, JSON.stringify(r));
    await ctx.close();
  }
} finally { if (browser) await browser.close(); server.close(); }
