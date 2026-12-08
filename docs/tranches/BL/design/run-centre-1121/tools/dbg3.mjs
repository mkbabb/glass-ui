import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const [tree = "c1", src = "touch"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = await chromium.launch({ headless: true });
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await ctx.route("http://page.local/**", async (route) => {
      const u = new URL(route.request().url()); let p = u.pathname.replace(/^\/page\//, ""); if (!p || p.endsWith("/")) p += "index.html";
      const f = join(TREE, `cpage-dist-${tree}`, p); if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=site&mount=open&cur=5&n=10`);
    await page.waitForFunction(() => window.__ready === true);
    await page.evaluate(() => { window.__dock.keepOpen(); const run = document.querySelector(".dock-run"); window.__log = []; const t0 = performance.now(); run.addEventListener("scroll", () => window.__log.push([+(performance.now() - t0).toFixed(0), run.scrollLeft, run.style.scrollSnapType])); for (const t of ["touchstart", "touchend", "scrollend"]) run.addEventListener(t, () => window.__log.push([+(performance.now() - t0).toFixed(0), t, run.scrollLeft])); });
    await new Promise((r) => setTimeout(r, 900));
    const box = await page.locator(".dock-run").boundingBox();
    for (const dist of [-140, 230, -70, -70]) {
      if (src === "wheel") { await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.mouse.wheel(-dist, 0); }
      else { const cdp = await ctx.newCDPSession(page);
      await cdp.send("Input.synthesizeScrollGesture", { x: box.x + box.width / 2, y: box.y + box.height / 2, xDistance: dist, yDistance: 0, gestureSourceType: src, speed: 900 });
      await cdp.detach(); }
      await new Promise((r) => setTimeout(r, 1600));
      const log = await page.evaluate(() => { const l = window.__log; window.__log = []; return l; });
      const near = await page.evaluate(() => { const run = document.querySelector(".dock-run"); const r = run.getBoundingClientRect(); const c = r.left + r.width / 2; let best = 1e9; for (const s of run.querySelectorAll("[data-page]")) { const b = s.getBoundingClientRect(); const d = b.left + b.width / 2 - c; if (Math.abs(d) < Math.abs(best)) best = d; } return [run.scrollLeft, +best.toFixed(2)]; });
      const snaps = await page.evaluate(() => { const run = document.querySelector(".dock-run"); const cs = getComputedStyle(run); const r = run.getBoundingClientRect(); const c = r.left + r.width / 2; const out = [+r.width.toFixed(1), run.scrollWidth, cs.scrollSnapType, cs.scrollPaddingInlineStart, cs.scrollPaddingInlineEnd, run.style.scrollSnapType]; for (const s of run.querySelectorAll("*")) { const a = getComputedStyle(s).scrollSnapAlign; if (a && a !== "none") { const b = s.getBoundingClientRect(); out.push([s.className.toString().slice(0, 30), s.dataset.page ?? "", a, +(b.left + b.width / 2 - c).toFixed(1), +b.width.toFixed(1)]); } } return out; });
      if (dist === -70) console.log(JSON.stringify(snaps));
      console.log(dist, JSON.stringify(near), JSON.stringify(log.filter((x, i) => typeof x[1] === "string" || i === log.length - 1)));
    }
  } finally { await ctx.close(); }
} finally { await browser.close(); }
