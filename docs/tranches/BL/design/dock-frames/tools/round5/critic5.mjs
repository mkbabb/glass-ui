// Round 5: a copy of tools/critique5/probe.mjs with round 2's morph reader (tools/round2/probe.mjs), which adds
// the first three flagged frames (each face's largest change and the plate's largest share in
// them) and the frame that carried each largest step, with the intervals of that frame and the
// one before it (the probe's frame callback runs before the spring's in a frame, so it reads each
// frame's write in the next one), and the first twelve frames.
// probe.mjs <engine> <out.json> [trees=c6-base,c6-cure] [cells=quarter,quarterexit,clockrule]
// The second challenge's round 4 critic. Each tree's slim page (tools/root/slim, built by its
// build.sh) is served from its slim-dist through page.route (no server). One browser per run,
// a context per cell, each page, context and the browser closed in a finally.
//   quarter      the fourier repro at 1440. The dock opens on a page whose every frame is kept
//                busy for 78 ms; in the frame the open lands (data-morphing leaves) the load
//                stops, and `gap` ms later the dock closes by Escape with an 80 ms task in the
//                arming task (arm) or in the close's first flagged frame (first). Each way runs
//                once with no load at all (fresh), and twice each with the load at gap 100 ms
//                (inside the quarter second the kept intervals outlive their last frame) and
//                gap 400 ms (past it). Per close: each face's largest change in one frame and
//                the plate's largest share of its travel in one frame.
//   quarterexit  the exit page. A Sheet is opened, then a Dialog over it. The Dialog closes on
//                a page painting every 80 ms; in the frame it leaves, the load stops, and
//                `gap` ms later the Sheet closes with an 80 ms close task (task) or its first
//                frame held 80 ms (first). Fresh (no load), gap 100 and gap 400, as above. Per
//                close: the Sheet's largest step in px and its frames.
//   clockrule    which style rules give a bare <span class="transition-disclosure"> its
//                transition (the round's prm table reads 0 s on v11.1.1 and 0.2 s here).
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c6-base,c6-cure", cellArg = "quarter,quarterexit,clockrule"] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r3 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(3));

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  const busy = (ms) => { const until = performance.now() + ms; while (performance.now() < until) {} };
  window.__busy = busy;
  window.__steady = (ms) => { window.__steadyOn = ms > 0; const loop = () => { if (!window.__steadyOn) return; busy(ms); requestAnimationFrame(loop); }; if (ms > 0) requestAnimationFrame(loop); };
  // One morph's frames; opt.busyAt maps a flagged frame's index (1 = the first painted with
  // data-morphing) to extra work in that frame's callback.
  const record = (d, ms, opt) => new Promise((done) => {
    const full = d.querySelector('.dock-layer--full'), sum = d.querySelector('.dock-layer--summary');
    const plate = d.querySelector('.dock-plate') || d;
    const all = [...full.querySelectorAll('[data-glass-dock-seat]')];
    const seats = [all[0], all[Math.floor(all.length / 2)], all[all.length - 1]].filter(Boolean);
    const seal = sum.querySelector('svg, [data-testid], span, *');
    const rows = []; const t0 = performance.now(); let last = t0, flagged = 0;
    const tick = (now) => {
      const p = plate.getBoundingClientRect();
      const m = d.hasAttribute('data-morphing') ? 1 : 0;
      const so = seats.map((s) => eff(s, d));
      rows.push({ t: +(now - t0).toFixed(1), dt: +(now - last).toFixed(1), m, w: +p.width.toFixed(2), sMax: Math.max(...so), sMin: Math.min(...so), seal: seal ? eff(seal, d) : null });
      last = now;
      if (m) flagged++;
      const extra = opt && opt.busyAt && m ? opt.busyAt[flagged] : 0;
      if (extra) busy(extra);
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows });
    };
    requestAnimationFrame(tick);
  });
  // Wait for the open to land, stop the load in that moment, wait gap ms, then close by
  // Escape with the task where 'way' puts it, recording the close.
  window.__land = (sel, gap, way, load) => new Promise((done) => {
    const d = document.querySelector(sel);
    let seen = false;
    const mo = new MutationObserver(() => {
      if (d.hasAttribute('data-morphing')) { seen = true; return; }
      if (!seen) return;
      mo.disconnect();
      if (load) window.__steadyOn = false;
      const landed = performance.now();
      setTimeout(() => {
        let armObs = null;
        if (way === 'arm') {
          armObs = new MutationObserver((list) => { for (const m of list) if (m.attributeName === 'data-morphing' && d.hasAttribute('data-morphing') && m.oldValue === null) { busy(80); armObs.disconnect(); return; } });
          armObs.observe(d, { attributes: true, attributeFilter: ['data-morphing'], attributeOldValue: true });
        }
        const rec = record(d, 1300, way === 'first' ? { busyAt: { 1: 80 } } : null);
        const startedAt = performance.now();
        const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]');
        seat.focus({ preventScroll: true });
        seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        rec.then((r) => { armObs?.disconnect(); done({ ...r, gapMs: +(startedAt - landed).toFixed(1) }); });
      }, gap);
    });
    mo.observe(d, { attributes: true, attributeFilter: ['data-morphing'] });
    if (load) window.__steady(78);
  });
})()`;

const EXIT_INIT = `(() => {
  const busy = (ms) => { const until = performance.now() + ms; while (performance.now() < until) {} };
  window.__lane = (ms) => { window.__laneOn = ms > 0; const loop = () => { if (!window.__laneOn) return; busy(ms); requestAnimationFrame(loop); }; if (ms > 0) requestAnimationFrame(loop); };
  const exitOf = (sel, which, opt) => new Promise((done) => {
    const rows = []; let last = null; let k = 0; const t0 = performance.now();
    window.__r3[which](false);
    if (opt && opt.closeBusy) busy(opt.closeBusy);
    const tick = (now) => {
      const el = document.querySelector(sel);
      rows.push({ t: +(now - t0).toFixed(1), dt: last == null ? null : +(now - last).toFixed(1), o: el ? +(+getComputedStyle(el).opacity).toFixed(3) : null, x: el ? +el.getBoundingClientRect().left.toFixed(1) : null });
      last = now;
      if (opt && opt.holdFirst && k === 0) busy(opt.holdFirst);
      k++;
      if (!el || now - t0 > 3000) { done({ rows }); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  // The Dialog over the Sheet closes (on the lane when load is set); in the frame it leaves
  // the lane stops, and gap ms later the Sheet closes with the hold 'way' names.
  window.__qx = (gap, way, load) => new Promise((done) => {
    const dsel = '[data-testid=r3-dialog]';
    if (load) window.__lane(78);
    const mo = new MutationObserver(() => {
      if (document.querySelector(dsel)) return;
      mo.disconnect();
      if (load) window.__laneOn = false;
      const gone = performance.now();
      setTimeout(() => {
        const startedAt = performance.now();
        exitOf('[data-testid=r3-sheet]', 'sheet', way === 'task' ? { closeBusy: 80 } : { holdFirst: 80 })
          .then((r) => done({ ...r, gapMs: +(startedAt - gone).toFixed(1) }));
      }, gap);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => window.__r3.dialog(false), load ? 200 : 0);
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

function morph(rows) {
  const i0 = rows.findIndex((r) => r.m);
  if (i0 < 0) return null;
  let i1 = i0; for (let i = i0; i < rows.length; i++) if (rows[i].m) i1 = i;
  return rows.slice(Math.max(0, i0 - 1), Math.min(rows.length, i1 + 2));
}
function readMorph(sp) {
  if (!sp) return null;
  const step = (k) => { let big = 0, at = null, dt = null, prevDt = null; for (let i = 1; i < sp.length; i++) { const a = sp[i - 1][k], b = sp[i][k]; if (a == null || b == null) continue; const v = Math.abs(b - a); if (v > big) (big = v), (at = i - 1), (dt = sp[i].dt), (prevDt = sp[i - 1].dt); } return { max: r3(big), frame: at, dt, prevDt }; };
  const travel = Math.abs(sp.at(-1).w - sp[0].w) || 1;
  let plateBig = 0, plateAt = null, plateDt = null;
  for (let i = 1; i < sp.length; i++) { const v = Math.abs(sp[i].w - sp[i - 1].w) / travel; if (v > plateBig) (plateBig = v), (plateAt = i - 1), (plateDt = sp[i].dt); }
  const first3 = (k) => Math.max(0, ...sp.slice(1, 4).map((r, i) => (r[k] == null || sp[i][k] == null ? 0 : Math.abs(r[k] - sp[i][k]))));
  const plate3 = Math.max(0, ...sp.slice(1, 4).map((r, i) => Math.abs(r.w - sp[i].w) / travel));
  return {
    dts: sp.slice(1, 5).map((r) => r.dt),
    ms: r3(sp.at(-1).t - sp[0].t),
    sMax: step("sMax"), sMin: step("sMin"), seal: step("seal"),
    face: r3(Math.max(step("sMax").max, step("sMin").max, step("seal").max ?? 0)),
    first3: { face: r3(Math.max(first3("sMax"), first3("sMin"), first3("seal"))), plate: r3(plate3) },
    faceAt: [step("sMax"), step("sMin"), step("seal")].reduce((x, y) => ((y.max ?? 0) > (x.max ?? 0) ? y : x)),
    plate: { maxShare: r3(plateBig), frame: plateAt, dt: plateDt },
    both: r3(Math.max(...sp.map((r) => Math.min(r.seal ?? 0, r.sMax)))),
    series: sp.slice(0, 12).map((r) => [r.dt, r.w, r.sMax, r.sMin, r.seal]),
  };
}

const SEL = "[data-testid=fourier-dock]";
async function quarter(page) {
  const out = [];
  const b = await page.locator(SEL).first().boundingBox();
  const run = async (way, gap, loadOn) => {
    await page.mouse.move(1436, 896);
    await page.waitForTimeout(700);
    const p = page.evaluate(([s, g, w, l]) => window.__land(s, g, w, l), [SEL, gap, way, loadOn]);
    await page.waitForTimeout(loadOn ? 250 : 40);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    const res = await p;
    await page.evaluate(() => { window.__steadyOn = false; });
    out.push({ way, gap, load: loadOn, gapMs: res.gapMs, close: readMorph(morph(res.rows)) });
  };
  for (const way of ["arm", "first"]) {
    await run(way, 20, false);
    for (let k = 0; k < 2; k++) await run(way, 20, true);
    for (let k = 0; k < 2; k++) await run(way, 400, true);
  }
  await page.mouse.move(1436, 896);
  return out;
}

async function quarterexit(page) {
  const out = [];
  const run = async (way, gap, loadOn) => {
    await page.evaluate(() => window.__r3.sheet(true));
    await page.waitForTimeout(900);
    await page.evaluate(() => window.__r3.dialog(true));
    await page.waitForTimeout(900);
    const open = await page.evaluate(() => [!!document.querySelector('[data-testid=r3-sheet]'), !!document.querySelector('[data-testid=r3-dialog]')]);
    const res = await page.evaluate(([g, w, l]) => window.__qx(g, w, l), [gap, way, loadOn]);
    await page.evaluate(() => { window.__laneOn = false; });
    const xs = res.rows.map((r) => r.x).filter((x) => x != null);
    let step = 0; for (let i = 1; i < xs.length; i++) step = Math.max(step, Math.abs(xs[i] - xs[i - 1]));
    out.push({ way, gap, load: loadOn, open, gapMs: res.gapMs, sheetStepPx: r3(step), frames: res.rows.length, dts: res.rows.slice(1, 7).map((r) => r.dt), series: res.rows.slice(0, 8).map((r) => [r.t, r.x]) });
    await page.waitForTimeout(500);
  };
  for (const way of ["task", "first"]) {
    await run(way, 20, false);
    for (let k = 0; k < 2; k++) await run(way, 20, true);
    for (let k = 0; k < 2; k++) await run(way, 400, true);
  }
  return out;
}

async function clockrule(page) {
  return page.evaluate(() => {
    const host = document.createElement("div");
    host.innerHTML = '<span class="transition-disclosure">c</span>';
    document.body.append(host);
    const el = host.firstElementChild;
    const cs = getComputedStyle(el);
    const found = [];
    const walk = (rules, at) => {
      for (const r of rules) {
        if (r.cssRules && !(r instanceof CSSStyleRule)) walk(r.cssRules, at + (r.conditionText ? " @" + r.conditionText : r.name ? " @layer " + r.name : ""));
        if (r instanceof CSSStyleRule) {
          let hit = false; try { hit = el.matches(r.selectorText); } catch {}
          const t = r.style.getPropertyValue("transition") || r.style.getPropertyValue("transition-duration") || r.style.getPropertyValue("transition-property");
          if (hit && t) found.push({ sel: r.selectorText.slice(0, 200), at, transition: t.slice(0, 200) });
          if (r.cssRules?.length) walk(r.cssRules, at);
        }
      }
    };
    for (const s of document.styleSheets) { try { walk(s.cssRules, ""); } catch {} }
    const res = { property: cs.transitionProperty, duration: cs.transitionDuration, timing: cs.transitionTimingFunction.slice(0, 120), found: found.slice(0, 12) };
    host.remove();
    return res;
  });
}

const CELLS = { quarter: ["fourier-dock", quarter, INIT], quarterexit: ["r3-exit", quarterexit, EXIT_INIT], clockrule: ["fourier-dock", clockrule, INIT] };
const res = { engine, trees, cells: {}, started: new Date().toISOString() };
const browser = await pw[engine].launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    res.cells[tree] = {};
    for (const c of cells) {
      const [pageName, fn, init] = CELLS[c];
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
      try {
        await ctx.addInitScript(init);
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
