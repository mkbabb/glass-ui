// probe.mjs <engine> <out.json> [trees=r8-base,r8-cure,r8-ship]: round 8's cell, the scroll
// cascade's column variant (`.scroll-cascade.scroll-cascade--columns > *`, scroll-driven), on the
// slim page's fourier dock page, which loads glass's styles. For each column index 0 to 6 (`--col`
// on the child), the page scrolls the child through its entry in steps of 1 % of its height and
// reads its opacity after two frames at each step. Three runs a tree. One browser per run, a context
// per tree, each page, the context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "r8-base,r8-cure,r8-ship"] = process.argv.slice(2);
const trees = treeArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

function route(ctx, tree) {
  const dist = join(TREES, tree, "slim-dist");
  return ctx.route(`http://${tree}.test/**`, (rt) => {
    const u = new URL(rt.request().url());
    let p = u.pathname.replace(/^\/slim\/?/, "");
    if (!p || p.endsWith("/")) p += "index.html";
    const f = join(dist, p);
    if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
    return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
  });
}

const COLUMNS_RUN = `async () => {
  const ok = CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: entry');
  document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'visible'; document.body.style.height = 'auto';
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const root = getComputedStyle(document.documentElement);
  const stagger = root.getPropertyValue('--scroll-cascade-column-stagger').trim();
  const rangeEnd = root.getPropertyValue('--scroll-cascade-range-end').trim();
  const cols = [];
  for (let c = 0; c <= 6; c++) {
    const wrap = document.createElement('div'); wrap.style.cssText = 'position:relative;height:4000px';
    const casc = document.createElement('div'); casc.className = 'scroll-cascade scroll-cascade--columns';
    casc.style.cssText = 'position:absolute;top:2000px;left:40px;width:300px';
    const child = document.createElement('div'); child.style.cssText = 'height:200px;background:#888;--col:' + c;
    casc.appendChild(child); wrap.appendChild(casc); document.body.appendChild(wrap);
    await frame();
    const vh = innerHeight, H = 200, top0 = child.getBoundingClientRect().top + scrollY;
    const rows = [];
    for (let k = 0; k <= 115; k++) {
      scrollTo(0, top0 + (k / 100) * H - vh);
      await frame();
      const r = child.getBoundingClientRect();
      rows.push({ entry: +((vh - r.top) / H).toFixed(4), p: +parseFloat(getComputedStyle(child).opacity).toFixed(4) });
    }
    wrap.remove(); scrollTo(0, 0);
    cols.push({ c, rows });
  }
  return { ok, stagger, rangeEnd, cols };
}`;

const res = { engine, trees, started: new Date().toISOString(), out: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    try {
      await route(ctx, tree);
      const page = await ctx.newPage();
      try {
        await page.goto(`http://${tree}.test/slim/?c=fourier-dock&scheme=light`, { waitUntil: "load", timeout: 30000 });
        await page.waitForFunction(() => window.__animReady === true, null, { timeout: 20000 });
        await page.waitForTimeout(500);
        const runs = [];
        for (let k = 0; k < 3; k++) { runs.push(await page.evaluate(`(${COLUMNS_RUN})()`)); await page.waitForTimeout(300); }
        res.out[tree] = runs;
      } finally { await page.close(); }
    } finally { await ctx.close(); }
  }
} finally {
  await browser.close();
}
res.ended = new Date().toISOString();
writeFileSync(outPath, JSON.stringify(res, null, 1));
const at = (rows, lv) => rows.find((x) => x.p >= lv)?.entry ?? null;
for (const tree of trees) for (const r of res.out[tree] ?? []) {
  console.log(`${engine} ${tree} ok=${r.ok} stagger=${r.stagger} range=${r.rangeEnd} ` +
    r.cols.map(({ c, rows }) => `c${c}: half ${at(rows, 0.5)} 0.9 ${at(rows, 0.9)} 0.995 ${at(rows, 0.995)}`).join(" | "));
}
