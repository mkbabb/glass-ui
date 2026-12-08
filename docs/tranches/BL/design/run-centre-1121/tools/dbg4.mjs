// dbg4.mjs <tree>: a wheel on the right-to-left run at 390: was it cancelled, and did it move.
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const [tree = "base"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = await chromium.launch({ headless: true });
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    await ctx.route("http://page.local/**", async (route) => {
      const u = new URL(route.request().url()); let p = u.pathname.replace(/^\/page\//, ""); if (!p || p.endsWith("/")) p += "index.html";
      const f = join(TREE, `cpage-dist-${tree}`, p); if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=rtl&mount=open&cur=1&n=10`);
    await page.waitForFunction(() => window.__ready === true);
    await page.evaluate(() => { window.__dock.keepOpen(); window.__w = []; const run = document.querySelector(".dock-run"); document.addEventListener("wheel", (e) => window.__w.push([e.deltaX, e.defaultPrevented, run.scrollLeft, getComputedStyle(run).direction]), { passive: true }); });
    await new Promise((r) => setTimeout(r, 900));
    const box = await page.locator(".dock-run").boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    for (const d of [-120, -120, -120, 120]) {
      const p0 = await page.evaluate(() => document.querySelector(".dock-run").scrollLeft);
      await page.mouse.wheel(d, 0);
      await new Promise((r) => setTimeout(r, 1200));
      const p1 = await page.evaluate(() => document.querySelector(".dock-run").scrollLeft);
      console.log(tree, d, p0, p1, JSON.stringify(await page.evaluate(() => { const w = window.__w; window.__w = []; return w; })));
    }
  } finally { await ctx.close(); }
} finally { await browser.close(); }
