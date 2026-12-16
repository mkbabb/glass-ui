// MEASURE-12 part H.4, the resume (RU-268 (a)): a copy of dock-frames' 11.1.2 arrival probe (tools/critique3 or round4),
// its trees taken from W12_FRAMES (m12/walker12.sh's slim builds over the current tree) and WebKit launched as 2287.
// probe.mjs <engine> <out.json> [trees=r4-base,r4-cure] [cells=hoverfade,moved,swapglyph]
// The second challenge's round 4 (build): three cells on the fold page, folded at rest, for
// what the round-3 critic read from the code only. Each tree's slim page (tools/root/slim,
// built by its build.sh) is served from its slim-dist through page.route (no server). One
// browser per run, a context per cell, each page, context and the browser closed in a finally.
//   hoverfade  a glyph that rests at 0.8 and keeps an opacity transition of its own (a hover
//              fade) is added beside the summary. Per frame, its effective opacity.
//   moved      two words beside the summary; the second is moved before the first
//              (insertBefore), as a keyed list's reorder does. Per frame, the moved word's
//              effective opacity and the other's.
//   swapglyph  a glyph in a mark box, its svg swapped for another every 400 ms, three times,
//              as an icon component swaps its element on a page change. Per frame, the
//              effective opacity of the svg on show.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = process.env.W12_FRAMES;
const [engine = "chromium", outPath, treeArg = "r4-base,r4-cure", cellArg = "hoverfade,moved,swapglyph"] = process.argv.slice(2);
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

async function hoverfade(page) {
  await page.waitForTimeout(300);
  const s = await state(page);
  const res = await page.evaluate(([sel, h]) => window.__watch(sel, () => { const g = document.createElement('span'); g.className = 'c4-hover'; g.textContent = '◆'; g.style.opacity = '0.8'; g.style.transition = 'opacity 0.2s ease'; (0, eval)(h).append(g); }, (d) => [d.querySelector('.c4-hover')], 500), [FOLD, host]);
  return { state: s, glyphAt08WithItsOwnTransition: shape(res.rows, 0) };
}
async function moved(page) {
  await page.waitForTimeout(300);
  const s = await state(page);
  await page.evaluate(([h]) => { const p = (0, eval)(h); for (const w of ['One', 'Two']) { const n = document.createElement('span'); n.className = 'c4-word c4-' + w; n.textContent = ' ' + w; p.append(n); } }, [host]);
  await page.waitForTimeout(600);
  const res = await page.evaluate(([sel, h]) => window.__watch(sel, () => { const p = (0, eval)(h); p.insertBefore(p.querySelector('.c4-Two'), p.querySelector('.c4-One')); }, (d) => [d.querySelector('.c4-Two'), d.querySelector('.c4-One')], 500), [FOLD, host]);
  return { state: s, movedWord: shape(res.rows, 0), otherWord: shape(res.rows, 1) };
}
async function swapglyph(page) {
  await page.waitForTimeout(300);
  const s = await state(page);
  const svg = (r) => `<svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="${r}"/></svg>`;
  await page.evaluate(([h, html]) => { const m = document.createElement('span'); m.className = 'c4-mark'; m.innerHTML = html; (0, eval)(h).append(m); }, [host, svg(6)]);
  await page.waitForTimeout(600);
  const res = await page.evaluate(([sel, rs]) => window.__watch(sel, (d) => {
    let i = 0;
    const id = setInterval(() => { const m = d.querySelector('.c4-mark'); m.innerHTML = rs[i % rs.length]; if (++i >= 3) clearInterval(id); }, 400);
  }, (d) => [d.querySelector('.c4-mark svg')], 1500), [FOLD, [svg(4), svg(5), svg(6)]]);
  return { state: s, glyphOnShow: shape(res.rows, 0) };
}

const CELLS = { hoverfade: ["r2-fold", hoverfade], moved: ["r2-fold", moved], swapglyph: ["r2-fold", swapglyph] };
const res = { engine, trees, cells: {}, started: new Date().toISOString() };
const browser = await pw[engine].launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` });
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
