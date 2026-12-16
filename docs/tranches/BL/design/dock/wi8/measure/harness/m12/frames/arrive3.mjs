// MEASURE-12 part H.4, the resume (RU-268 (a)): a copy of dock-frames' 11.1.2 arrival probe (tools/critique3 or round4),
// its trees taken from W12_FRAMES (m12/walker12.sh's slim builds over the current tree) and WebKit launched as 2287.
// probe.mjs <engine> <out.json> [trees=c3-base,c3-cure] [cells=steady,ticker,badge,rest,inframe]
// The second challenge's round-2 critic. Each tree's slim page (tools/root/slim, built by its
// build.sh) is served from its slim-dist through page.route (no server). One browser per run,
// a context per cell, each page, context and the browser closed in a finally.
//   steady   the fourier repro at 1440: a frame callback that keeps each frame busy for 20 ms,
//            then 31 ms, so frames come steadily about 22 and 33 ms apart (a display or a
//            power mode that paints at 45 or 30 Hz). 3 opens (hover) and 3 closes (Escape). Per morph: the median frame
//            interval, the time from the first flagged frame until the plate is within 0.5 px
//            of its end width, and how long `data-morphing` stays set.
//   ticker   the fold page folded at rest: the summary's text is rewritten every 100 ms for
//            1.5 s, and then every 1000 ms for 3 s (a live readout, a timer). Per frame, the
//            text's effective opacity.
//   badge    the fold page folded at rest: a badge (an svg and a count, one element) is added
//            to the summary; 500 ms later its count's text changes in place. Per frame, the
//            svg's effective opacity.
//   rest     the fold page folded at rest: a glyph whose own rest opacity is 0.8 is added.
//            Per frame, its effective opacity.
//   inframe  the fourier repro: an open reversed by Escape, dispatched inside the frame
//            callback in which the scalar first passes 0.35. The plate's width steps from that
//            frame on.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = process.env.W12_FRAMES;
const [engine = "chromium", outPath, treeArg = "c3-base,c3-cure", cellArg = "steady,ticker,badge,rest,inframe"] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r3 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(3));
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  window.__eff = eff;
  const busy = (ms) => { const until = performance.now() + ms; while (performance.now() < until) {} };
  window.__steady = (ms) => { window.__steadyOn = ms > 0; const loop = () => { if (!window.__steadyOn) return; busy(ms); requestAnimationFrame(loop); }; if (ms > 0) requestAnimationFrame(loop); };
  window.__m = (sel, ms, opt) => new Promise((done) => {
    const d = document.querySelector(sel);
    const plate = d.querySelector('.dock-plate') || d;
    const full = d.querySelector('.dock-layer--full');
    const rows = []; const t0 = performance.now(); let last = t0, fired = null;
    const tick = (now) => {
      const p = plate.getBoundingClientRect();
      const mt = +(d.style.getPropertyValue('--dock-morph-t') || 'NaN'); const m = d.hasAttribute('data-morphing') ? 1 : 0;
      rows.push({ t: +(now - t0).toFixed(1), dt: +(now - last).toFixed(1), m, mt, w: +p.width.toFixed(2) });
      last = now;
      if (opt && opt.inframe && !fired && m && mt >= opt.inframe) {
        fired = { t: +(now - t0).toFixed(1), mt };
        const s = full.querySelector('[data-glass-dock-seat]'); s.focus({ preventScroll: true }); s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      }
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows, fired });
    };
    requestAnimationFrame(tick);
  });
  // Per frame, the effective opacity of what get() returns, for ms after op() runs in the third frame.
  window.__watch = (sel, op, get, ms) => new Promise((done) => {
    const d = document.querySelector(sel);
    const rows = []; const t0 = performance.now(); let k = 0, t1 = null;
    const tick = (now) => {
      if (k === 2) { t1 = now; op(d); }
      const el = get(d);
      rows.push({ t: +(now - t0).toFixed(1), k, o: el ? eff(el, d) : null, m: d.hasAttribute('data-morphing') ? 1 : 0 });
      k++;
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows, t1: t1 == null ? null : +(t1 - t0).toFixed(1) });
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

const SEL = "[data-testid=fourier-dock]";
function morphRead(rows) {
  const i0 = rows.findIndex((r) => r.m);
  if (i0 < 0) return null;
  let i1 = i0; for (let i = i0; i < rows.length; i++) if (rows[i].m) i1 = i;
  const sp = rows.slice(Math.max(0, i0 - 1));
  const end = rows.at(-1).w, start = sp[0].w;
  const t0 = rows[i0].t;
  const near = sp.findIndex((r, j) => j > 0 && sp.slice(j).every((q) => Math.abs(q.w - end) <= 0.5));
  return {
    travelPx: r3(Math.abs(end - start)),
    medianFrameMs: median(rows.slice(i0, i1 + 1).map((r) => r.dt)),
    plateWithinHalfPxMs: near > 0 ? r3(sp[near].t - t0) : null,
    morphingMs: r3(rows[Math.min(i1 + 1, rows.length - 1)].t - t0),
    frames: i1 - i0 + 1,
  };
}
async function hoverOpen(page, opt) {
  const b = await page.locator(SEL).first().boundingBox();
  const p = page.evaluate(([s, o]) => window.__m(s, 1600, o), [SEL, opt ?? null]);
  await page.waitForTimeout(60);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  return p;
}
async function escClose(page) {
  const p = page.evaluate(([s]) => window.__m(s, 1600, null), [SEL]);
  await page.waitForTimeout(60);
  await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [SEL]);
  return p;
}

async function steady(page) {
  const out = [];
  for (const busyMs of [20, 31]) {
    await page.evaluate((ms) => window.__steady(ms), busyMs);
    try {
      for (let k = 0; k < 3; k++) {
        const open = await hoverOpen(page);
        await page.waitForTimeout(200);
        const close = await escClose(page);
        await page.mouse.move(1436, 896);
        await page.waitForTimeout(900);
        out.push({ k, busyMs, open: morphRead(open.rows), close: morphRead(close.rows) });
      }
    } finally { await page.evaluate(() => window.__steady(0)); }
    await page.waitForTimeout(300);
  }
  await page.waitForTimeout(300);
  // The same page with no load, for the 60 Hz figure.
  const open = await hoverOpen(page);
  await page.waitForTimeout(200);
  const close = await escClose(page);
  await page.mouse.move(1436, 896);
  await page.waitForTimeout(700);
  return { morphs: out, unloaded: { open: morphRead(open.rows), close: morphRead(close.rows) } };
}

async function inframe(page) {
  const o = await hoverOpen(page, { inframe: 0.35 });
  const rows = o.rows; const i = rows.findIndex((r) => o.fired && r.t >= o.fired.t);
  const w = rows.slice(Math.max(0, i - 1), i + 7).map((r) => r.w);
  return { fired: o.fired, widthStepsFromReversal: w.slice(1).map((x, j) => r3(x - w[j])), dts: rows.slice(i, i + 7).map((r) => r.dt) };
}

const FOLD = "[data-testid=r2-fold]";
function shape(res) {
  const rows = res.rows.filter((r) => r.k >= 3 && r.o != null);
  if (!rows.length) return null;
  let up = 0, down = 0, dips = 0;
  for (let i = 1; i < rows.length; i++) { const v = rows[i].o - rows[i - 1].o; if (v > up) up = v; if (-v > down) down = -v; if (rows[i].o < 0.5 && rows[i - 1].o >= 0.5) dips++; }
  if (rows[0].o < 0.5) dips++;
  return { first: rows[0].o, lowest: Math.min(...rows.map((r) => r.o)), framesUnderHalf: rows.filter((r) => r.o < 0.5).length, framesUnder099: rows.filter((r) => r.o < 0.99).length, frames: rows.length, dipsUnderHalf: dips, largestFall: r3(down), largestRise: r3(up), series: rows.slice(0, 24).map((r) => r.o) };
}
async function folded(page) {
  return page.evaluate(([s]) => { const d = document.querySelector(s); return { collapsed: d.classList.contains("collapsed"), morphing: d.hasAttribute("data-morphing"), summary: d.getAttribute("data-summary") }; }, [FOLD]);
}
async function ticker(page) {
  await page.waitForTimeout(300);
  const state = await folded(page);
  const fast = await page.evaluate(([s]) => window.__watch(s, () => { let i = 0; const id = setInterval(() => { window.__r2.setSummary(`Frame ${++i}`); if (i >= 15) clearInterval(id); }, 100); }, (d) => d.querySelector('[data-testid=r2-sum]'), 1700), [FOLD]);
  await page.waitForTimeout(400);
  const slow = await page.evaluate(([s]) => window.__watch(s, () => { let i = 0; const id = setInterval(() => { window.__r2.setSummary(`0:0${++i}`); if (i >= 3) clearInterval(id); }, 1000); }, (d) => d.querySelector('[data-testid=r2-sum]'), 3300), [FOLD]);
  return { state, every100ms: shape(fast), every1000ms: shape(slow) };
}
async function badge(page) {
  await page.waitForTimeout(300);
  const state = await folded(page);
  await page.evaluate(([s]) => { const d = document.querySelector(s); const host = d.querySelector('[data-testid=r2-sum]').parentElement; const b = document.createElement('span'); b.className = 'c3-badge'; b.innerHTML = '<svg width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>3'; host.append(b); }, [FOLD]);
  await page.waitForTimeout(600);
  const res = await page.evaluate(([s]) => window.__watch(s, (d) => { const b = d.querySelector('.c3-badge'); b.lastChild.data = '4'; }, (d) => d.querySelector('.c3-badge svg'), 500), [FOLD]);
  return { state, svgBesideTheCount: shape(res) };
}
async function rest(page) {
  await page.waitForTimeout(300);
  const state = await folded(page);
  const res = await page.evaluate(([s]) => window.__watch(s, (d) => { const host = d.querySelector('[data-testid=r2-sum]').parentElement; const g = document.createElement('span'); g.className = 'c3-dim'; g.textContent = '◆'; g.style.opacity = '0.8'; host.append(g); }, (d) => d.querySelector('.c3-dim'), 500), [FOLD]);
  return { state, glyphAtRest08: shape(res) };
}

const CELLS = { steady: ["fourier-dock", steady], ticker: ["r2-fold", ticker], badge: ["r2-fold", badge], rest: ["r2-fold", rest], inframe: ["fourier-dock", inframe] };
const res = { engine, trees, cells: {} };
const browser = await pw[engine].launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` });
try {
  for (const tree of trees) {
    res.cells[tree] = {};
    for (const c of cells) {
      const [pageName, fn] = CELLS[c];
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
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
} finally { await browser.close(); writeFileSync(outPath, JSON.stringify(res, null, 1)); }
