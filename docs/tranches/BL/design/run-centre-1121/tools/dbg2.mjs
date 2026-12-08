import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1";
const [tree = "base", width = "390", extra = ""] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const browser = await chromium.launch({ headless: true });
try {
  const coarse = width === "390";
  const ctx = await browser.newContext({ viewport: { width: +width, height: 844 }, ...(coarse ? { hasTouch: true, isMobile: true } : {}) });
  try {
    await ctx.route("http://page.local/**", async (route) => {
      const u = new URL(route.request().url()); let p = u.pathname.replace(/^\/page\//, ""); if (!p || p.endsWith("/")) p += "index.html";
      const f = join(TREE, `cpage-dist-${tree}`, p); if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=site&mount=open&cur=1&n=10&${extra}`);
    await page.waitForFunction(() => window.__ready === true);
    const log = await page.evaluate(async () => {
      window.__dock.keepOpen();
      const run = document.querySelector(".dock-run");
      const w = (i) => run.querySelector(`[data-page="${i}"]`).getBoundingClientRect().width.toFixed(1);
      const s1 = run.querySelector('[data-page="1"]');
      const cs = getComputedStyle(s1);
      const out = [["s1", cs.inlineSize, cs.width, cs.transitionProperty, cs.transitionDuration, [...s1.classList].join(" ")]];
      for (let i = 0; i < 30; i++) await new Promise((r) => requestAnimationFrame(r));
      window.__setCur(2);
      for (let i = 0; i < 40; i++) { await new Promise((r) => requestAnimationFrame(r)); if (i < 5 || i % 8 === 0) out.push([i, w(1), w(2), run.scrollLeft]); }
      const c2 = getComputedStyle(s1);
      out.push(["s1 after", c2.inlineSize, c2.width]);
      return out;
    });
    for (const l of log) console.log(JSON.stringify(l));
  } finally { await ctx.close(); }
} finally { await browser.close(); }
