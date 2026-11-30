// probe.mjs <engine> <out.json> [trees] [cells]: the round-5 critic's copy of round 3's probe
// (tools/round3/probe.mjs), with one cell added and every exit frame kept:
//   exitsteady  the exit page on lanes whose frame callback is busy 31, 20, 14 and 0 ms (about
//               30, 45 and 60 Hz, and the engine's own rate): a Dialog and a side Sheet, each
//               opened, left 1.6 s and closed from a task, three times each per lane. Per
//               close: the time from the close until role="dialog" leaves, the clock, the
//               median frame and every frame's [t, role, opacity, x].
// Round 3's own header follows.
// probe.mjs <engine> <out.json> [trees=c4-base,c4-cure] [cells=steady,ticker,badge,rest,inframe,exit,exitreduced,exitlong,squeeze]
// The second challenge's round 3 (build). The critic's cells (tools/critique3/probe.mjs:
// steady, ticker, badge, rest, inframe), with steady read at five rates, and three of this
// round's own. Each tree's slim page (tools/root/slim, built by its build.sh) is served from
// its slim-dist through page.route (no server). One browser per run, a context per cell,
// each page, context and the browser closed in a finally.
//   steady    the fourier repro at 1440: a frame callback keeps each frame busy for 10, 14, 20
//             and 31 ms, and then the page runs with no load. On Chromium's headless shell, which
//             paints at 120 Hz, frames then come 8 and 17 ms apart in turn, 17 ms apart (60 Hz),
//             17 and 25 ms apart in turn (about 45 Hz), 33 ms apart (30 Hz), and 8 ms apart
//             (120 Hz). 3 opens (hover) and 3 closes (Escape) at each. Per morph: the frame
//             intervals, the time from the first flagged frame until the plate is within 0.5 px
//             of its end width, and how long `data-morphing` stays set.
//   ticker, badge, rest, inframe   as the critic's.
//   exit      the exit page on a lane painting about every 80 ms (a frame callback busy
//             for 78 ms): a Dialog and a side Sheet with no detents, each opened, left to
//             land for 1.6 s and closed from a task, three times each; then the same under
//             reduced motion. Per close: the time from the close to the first frame with
//             no `role="dialog"` in the page, the clock the stylesheet gives (the row's
//             exit duration, x1.5 for the Dialog, held to 200 ms under reduced motion),
//             and the frame interval.
//   exitlong  the same page with no load: the exit's second frame is held by an 80 ms
//             task. Per close: the content's largest one-frame change of opacity, and the
//             close-to-gone time.
//   squeeze   three-seat docks in hosts narrowed 0, 1, 2, 3, 4 and 8 px below the width
//             each asks (the overflow study's squeeze); the end seat focused by keyboard.
//             Per dock: data-run-fits, the run's overflow and scroll range, how far the run
//             and the seats moved, and how much of the end seat's ring is cut by an
//             ancestor that clips.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c4-base,c4-cure", cellArg = "steady,ticker,badge,rest,inframe,exit,exitreduced,exitlong,squeeze"] = process.argv.slice(2);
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
    dts: rows.slice(i0, i1 + 1).map((r) => r.dt),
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
  for (const busyMs of [10, 14, 20, 31]) {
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


// ── exit: the Dialog's and the Sheet's exit on a slow lane ──────────────────────────────
const EXIT_INIT = `(() => {
  const busy = (ms) => { const until = performance.now() + ms; while (performance.now() < until) {} };
  window.__lane = (ms) => { window.__laneOn = ms > 0; const loop = () => { if (!window.__laneOn) return; busy(ms); requestAnimationFrame(loop); }; if (ms > 0) requestAnimationFrame(loop); };
  window.__clockOf = (row, stretch, reduced) => {
    const p = document.createElement('div');
    p.style.cssText = 'position:absolute;visibility:hidden;transition-duration:var(--spring-' + row + '-exit-duration);animation-duration:var(--duration-fast)';
    document.body.appendChild(p); const cs = getComputedStyle(p);
    const ms = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
    const e = ms(cs.transitionDuration) * stretch; const f = ms(cs.animationDuration); p.remove();
    return +(reduced ? Math.min(e, f) : e).toFixed(1);
  };
  // Close in a task, then read each frame until role="dialog" leaves the page.
  window.__exit = (which, opt) => new Promise((done) => {
    const sel = which === 'dialog' ? '[data-testid=r3-dialog]' : '[data-testid=r3-sheet]';
    const rows = []; let last = null; let k = 0; const t0 = performance.now();
    // The frame whose callbacks are running; the exit removes the surface inside them, so a
    // removal seen by the observer belongs to that frame, the first one painted without it.
    let frameNow = null, goneFrame = null;
    const obs = new MutationObserver(() => { if (goneFrame == null && frameNow != null && !document.querySelector('[role=dialog]') && !document.querySelector(sel)) goneFrame = frameNow; });
    obs.observe(document.body, { childList: true, subtree: true });
    window.__r3[which](false);
    const tick = (now) => {
      frameNow = now;
      const el = document.querySelector(sel); const role = document.querySelector('[role=dialog]');
      const cs = el ? getComputedStyle(el) : null;
      rows.push({ t: +(now - t0).toFixed(1), dt: last == null ? null : +(now - last).toFixed(1), role: role ? 1 : 0, o: cs ? +(+cs.opacity).toFixed(3) : null, x: el ? +el.getBoundingClientRect().left.toFixed(1) : null });
      last = now;
      if (opt && opt.holdSecond && k === 1) busy(opt.holdSecond);
      k++;
      if (!role && !el) { obs.disconnect(); done({ rows, gone: goneFrame == null ? rows.at(-1).t : +(goneFrame - t0).toFixed(1) }); return; }
      if (now - t0 > 3000) { obs.disconnect(); done({ rows, gone: null }); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
})()`;
async function exitRun(page, laneMs, reduced, holdSecond) {
  const out = [];
  await page.evaluate((ms) => window.__lane(ms), laneMs);
  try {
    for (const which of ["dialog", "sheet"]) {
      for (let k = 0; k < 3; k++) {
        await page.evaluate((w) => window.__r3[w](true), which);
        await page.waitForTimeout(1600);
        const open = await page.evaluate(() => !!document.querySelector('[role=dialog]'));
        const res = await page.evaluate(([w, h]) => window.__exit(w, h ? { holdSecond: h } : null), [which, holdSecond]);
        const clock = await page.evaluate(([w, r]) => window.__clockOf(w === 'dialog' ? 'present' : 'panel', w === 'dialog' ? 1.5 : 1, r), [which, reduced]);
        const dts = res.rows.map((r) => r.dt).filter((d) => d != null);
        const os = res.rows.map((r) => r.o).filter((o) => o != null);
        let step = 0; for (let i = 1; i < os.length; i++) step = Math.max(step, Math.abs(os[i] - os[i - 1]));
        out.push({ which, k, open, clockMs: clock, goneMs: res.gone, frameMs: median(dts), frames: res.rows.length, overClockMs: res.gone == null ? null : r3(res.gone - clock), largestOpacityStep: r3(step), series: res.rows.map((r) => [r.t, r.dt, r.role, r.o, r.x]) });
        await page.waitForTimeout(400);
      }
    }
  } finally { await page.evaluate(() => window.__lane(0)); }
  return out;
}
async function exitCell(page, ctx) { return { lane80: await exitRun(page, 78, false, 0) }; }
async function exitReducedCell(page) { return { lane80: await exitRun(page, 78, true, 0) }; }
async function exitSteadyCell(page) { const out = {}; for (const ms of [31, 20, 14, 0]) out["busy" + ms] = await exitRun(page, ms, false, 0); return out; }
async function exitLongCell(page) { return { hold80: await exitRun(page, 0, false, 80) }; }

// ── squeeze: the end seat's ring in a run a few pixels narrower than it asks ────────────
async function squeeze(page) {
  const out = [];
  for (const n of [0, 1, 2, 3, 4, 8]) {
    const sel = `[data-testid=sq-${n}]`;
    const before = await page.evaluate(([s, n]) => {
      const h = document.querySelector(s); const d = h.querySelector('.glass-dock');
      const w = d.getBoundingClientRect().width; h.style.inlineSize = (w - n) + 'px'; h.style.alignItems = 'stretch';
      return { natural: +w.toFixed(2), host: +(w - n).toFixed(2) };
    }, [sel, n]);
    await page.waitForTimeout(900);
    const read = () => page.evaluate(([s]) => {
      const d = document.querySelector(s).querySelector('.glass-dock');
      const run = d.querySelector('.dock-layers > .dock-run');
      const seats = [...run.children].filter((c) => !c.classList.contains('dock-run-mark'));
      const last = seats.at(-1); const f = last.matches('button,[tabindex]') ? last : last.querySelector('button,[tabindex]');
      const cs = getComputedStyle(run);
      const fr = f.getBoundingClientRect(); const fcs = getComputedStyle(f);
      const reach = parseFloat(fcs.outlineWidth || '0') + parseFloat(fcs.outlineOffset || '0');
      let clipR = Infinity, clipL = -Infinity, clipper = null;
      for (let e = f.parentElement; e && e !== document.body; e = e.parentElement) {
        const c = getComputedStyle(e);
        const clips = c.overflowX !== 'visible' || /paint|strict|content/.test(c.contain) || (c.clipPath && c.clipPath !== 'none');
        if (!clips) continue;
        const r = e.getBoundingClientRect();
        const right = c.overflowX !== 'visible' ? r.left + e.clientLeft + e.clientWidth : r.right;
        const left = c.overflowX !== 'visible' ? r.left + e.clientLeft : r.left;
        if (right < clipR) { clipR = right; clipper = (e.className && typeof e.className === 'string' ? e.className.split(' ')[0] : e.tagName) + ' ' + c.overflowX; }
        if (left > clipL) clipL = left;
      }
      const ringR = fr.right + reach;
      return {
        fits: d.hasAttribute('data-run-fits'), overflowX: cs.overflowX, range: run.scrollWidth - run.clientWidth, run: run.scrollWidth + '/' + run.clientWidth, scrollLeft: run.scrollLeft,
        seat0: +seats[0].getBoundingClientRect().left.toFixed(2), endRight: +fr.right.toFixed(2), reach: +reach.toFixed(2),
        ringCutPx: Number.isFinite(clipR) ? +Math.max(0, ringR - clipR).toFixed(2) : 0, clipper,
        focused: document.activeElement === f, visible: f.matches(':focus-visible'),
      };
    }, [sel]);
    const rest = await read();
    // Focus the end seat by keyboard: a key first, so the focus is a keyboard focus.
    await page.keyboard.press('Shift');
    await page.evaluate(([s]) => { const d = document.querySelector(s).querySelector('.glass-dock'); const run = d.querySelector('.dock-layers > .dock-run'); const seats = [...run.children].filter((c) => !c.classList.contains('dock-run-mark')); const last = seats.at(-1); const f = last.matches('button,[tabindex]') ? last : last.querySelector('button,[tabindex]'); f.focus(); }, [sel]);
    await page.waitForTimeout(700);
    const focused = await read();
    await page.evaluate(() => document.activeElement?.blur());
    out.push({ n, ...before, rest, focused, runMoved: r3(focused.seat0 - rest.seat0) });
  }
  return out;
}

const CELLS = { steady: ["fourier-dock", steady], ticker: ["r2-fold", ticker], badge: ["r2-fold", badge], rest: ["r2-fold", rest], inframe: ["fourier-dock", inframe], exit: ["r3-exit", exitCell], exitreduced: ["r3-exit", exitReducedCell, "reduce"], exitlong: ["r3-exit", exitLongCell], exitsteady: ["r3-exit", exitSteadyCell], squeeze: ["r3-squeeze", squeeze] };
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
        await ctx.addInitScript(EXIT_INIT);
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
