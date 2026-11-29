// probe.mjs <engine> <out.json> [trees=r5-base,r5-cure] [cells=pulse,bloom]
// The second challenge's round 5 (build): the round-4 critic's minor 4, on the fold page,
// folded at rest. Each tree's slim page (tools/root/slim, built by its build.sh) is served from
// its slim-dist through page.route (no server). One browser per run, a context per cell, each
// page, context and the browser closed in a finally.
//   pulse  a status dot with an endless animation of its own (a scale pulse, 1.2 s, infinite)
//          is added beside the summary. Per frame, its effective opacity.
//   bloom  the same dot with an animation that ends (opacity 0 to 1 over 0.3 s, once), as a
//          dot that blooms in by its own animation does. Per frame, its effective opacity.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "r5-base,r5-cure", cellArg = "pulse,bloom"] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r3 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(3));

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  // Per frame, the effective opacity of each element get() returns, for ms after op() runs in
  // the third frame.
  window.__watch = (sel, op, get, ms) => new Promise((done) => {
    const d = document.querySelector(sel);
    const rows = []; const t0 = performance.now(); let k = 0;
    const tick = (now) => {
      if (k === 2) op(d);
      rows.push({ t: +(now - t0).toFixed(1), k, o: get(d).map((el) => (el ? eff(el, d) : null)) });
      k++;
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows });
    };
    requestAnimationFrame(tick);
  });
})()`;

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
async function load(page, tree, name) {
  await page.goto(`http://${tree}.test/slim/?c=${name}&scheme=light`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__animReady === true, null, { timeout: 20000 });
  const err = await page.evaluate(() => window.__animError);
  if (err) throw new Error(err);
  await page.waitForTimeout(800);
}

const FOLD = "[data-testid=r2-fold]";
/** One element's series from the third frame on: first, lowest, largest rise and fall, frames under 0.5, dips. */
function shape(rows, i) {
  const v = rows.filter((r) => r.k >= 3 && r.o[i] != null).map((r) => r.o[i]);
  if (!v.length) return null;
  let up = 0, down = 0, dips = v[0] < 0.5 ? 1 : 0;
  for (let j = 1; j < v.length; j++) { const d = v[j] - v[j - 1]; up = Math.max(up, d); down = Math.max(down, -d); if (v[j] < 0.5 && v[j - 1] >= 0.5) dips++; }
  return { first: v[0], lowest: Math.min(...v), last: v.at(-1), largestRise: r3(up), largestFall: r3(down), framesUnderHalf: v.filter((x) => x < 0.5).length, dipsUnderHalf: dips, frames: v.length, series: v.slice(0, 24) };
}
const state = (page) => page.evaluate(([s]) => { const d = document.querySelector(s); return { collapsed: d.classList.contains("collapsed"), summary: d.getAttribute("data-summary") }; }, [FOLD]);
const host = `document.querySelector('${FOLD}').querySelector('[data-testid=r2-sum]').parentElement`;

const STYLE = "@keyframes c5-pulse { 50% { transform: scale(1.3); } } @keyframes c5-bloom { from { opacity: 0; } to { opacity: 1; } }";
async function dot(page, animation) {
  await page.waitForTimeout(300);
  const s = await state(page);
  await page.evaluate((css) => { const st = document.createElement('style'); st.textContent = css; document.head.append(st); }, STYLE);
  const res = await page.evaluate(([sel, h, anim]) => window.__watch(sel, () => { const g = document.createElement('span'); g.className = 'c5-dot'; g.textContent = '●'; g.style.display = 'inline-block'; g.style.animation = anim; (0, eval)(h).append(g); }, (d) => [d.querySelector('.c5-dot')], 500), [FOLD, host, animation]);
  return { state: s, dot: shape(res.rows, 0) };
}
const pulse = (page) => dot(page, "c5-pulse 1.2s ease-in-out infinite");
const bloom = (page) => dot(page, "c5-bloom 0.3s ease-out");

const CELLS = { pulse: ["r2-fold", pulse], bloom: ["r2-fold", bloom] };
const res = { engine, trees, cells: {}, started: new Date().toISOString() };
const browser = await pw[engine].launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    res.cells[tree] = {};
    for (const c of cells) {
      const [pageName, fn, motion] = CELLS[c];
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: motion ?? "no-preference" });
      try {
        await ctx.addInitScript(INIT);
        await route(ctx, tree);
        const page = await ctx.newPage();
        try {
          await load(page, tree, pageName);
          res.cells[tree][c] = await fn(page, ctx);
        } catch (e) {
          res.cells[tree][c] = { error: String(e).slice(0, 400) };
        } finally { await page.close(); }
      } finally { await ctx.close(); }
      console.error(engine, tree, c, "done");
    }
  }
} finally { await browser.close(); res.ended = new Date().toISOString(); writeFileSync(outPath, JSON.stringify(res, null, 1)); }
