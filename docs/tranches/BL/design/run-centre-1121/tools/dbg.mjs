import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const tree = process.argv[2] ?? "c0";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = await chromium.launch({ headless: true });
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, colorScheme: "dark" });
  try {
    await ctx.route("http://page.local/**", async (route) => {
      const u = new URL(route.request().url()); let p = u.pathname.replace(/^\/page\//, ""); if (!p || p.endsWith("/")) p += "index.html";
      const f = join(TREE, `cpage-dist-${tree}`, p); if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=site&mount=open&cur=1&n=10&${process.argv[3] ?? ""}`);
    await page.waitForFunction(() => window.__ready === true);
    await page.evaluate(() => { globalThis.SEQ = [5, 10, 1, 2]; });
    const log = await page.evaluate(async () => {
      const run = document.querySelector(".dock-run");
      const out = [];
      const t0 = performance.now();
      const seat = (i) => { const s = run.querySelector(`[data-page="${i}"]`); const b = s.getBoundingClientRect(); const r = run.getBoundingClientRect(); return +(b.left + b.width / 2 - r.left - r.width / 2).toFixed(1); };
      const rd = (tag) => out.push([tag, +(performance.now() - t0).toFixed(0), run.scrollLeft, run.style.scrollSnapType, seat(1), seat(2)]);
      new MutationObserver((rs) => { if (rs.some((r) => r.attributeName === "aria-current")) rd("mo"); }).observe(run, { attributes: true, subtree: true, attributeFilter: ["aria-current", "style"] });
      for (let i = 0; i < 60; i++) { await new Promise((r) => requestAnimationFrame(r)); if (i % 10 === 0) rd("f" + i); }
      for (const k of (globalThis.SEQ ?? [2])) {
        window.__setCur(k); rd("set" + k);
        for (let i = 0; i < 90; i++) { await new Promise((r) => requestAnimationFrame(r)); if (i < 3 || i % 30 === 0) rd("g" + k + "-" + i); }
      }
      return out;
    });
    for (const l of log) console.log(JSON.stringify(l));
  } finally { await ctx.close(); }
} finally { await browser.close(); }
