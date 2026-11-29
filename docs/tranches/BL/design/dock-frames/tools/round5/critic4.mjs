// Round 5: a copy of tools/critique4/probe.mjs with round 2's morph reader (tools/round2/probe.mjs), which adds
// the first three flagged frames (each face's largest change and the plate's largest share in
// them) and the frame that carried each largest step, with the intervals of that frame and the
// one before it (the probe's frame callback runs before the spring's in a frame, so it reads each
// frame's write in the next one), and the first twelve frames.
// probe.mjs <engine> <out.json> [trees=c5-base,c5-cure] [cells=stale,stalexit,mid,middrop,rm,keyed]
// The second challenge's round 3 critic. Each tree's slim page (tools/root/slim, built by its
// build.sh) is served from its slim-dist through page.route (no server). One browser per run,
// a context per cell, each page, context and the browser closed in a finally.
//   stale     the fourier repro at 1440, an 80 ms task at a motion's start in three places: in the
//             arming task (arm), in the first flagged frame's callback, so the morph's second
//             frame is long (first), and in the second's (second). Once each on the fresh page,
//             then twice each after one open and one close on a page whose every frame is kept
//             busy for 78 ms (frames about 80 ms apart, so the clocks note that rate), the load
//             stopped and 1.2 s with no motion. Per morph: each face's largest change in one
//             frame and the plate's largest share of its travel in one frame.
//   stalexit  the exit page. A Dialog and a side Sheet, each closed with the exit's second
//             frame held 80 ms long: twice on a page with no load (fresh), then twice after the
//             surface was opened on a page painting every 80 ms and the load was stopped 1 s
//             before the close (stale). Per close: the Dialog's largest change of opacity in one
//             frame, or the Sheet's largest step in px.
//   prm, prmoff   the computed clocks of four lines item 6 moved (an overlay's and a menu's
//             reveal fade, a press under .motion-calm, the disclosure chevron), under reduced
//             motion and without it, as glass's page has them and with every -settle zeroed
//             (Home Assistant's arm); and a frame callback's timestamp against the timeline's.
//   mid       the fourier repro: an 80 ms task in the morph's fourth frame, near the spring's
//             fastest. Chromium's headless shell paints at 120 Hz, so there each frame is first
//             held near 60 Hz (a frame callback busy for 14 ms), as WebKit paints unloaded.
//   middrop   as mid, with one frame dropped just before it: 20 ms more in the second frame.
//   rm        the fourier repro under reduced motion: 3 opens by hover and 3 closes by Escape.
//             Per morph: frames painted with data-morphing, frames until the plate's width
//             stops, each face's fade length and its largest change in one frame.
//   keyed     the fold page folded at rest: a word beside the summary is replaced by a new
//             element every 100 ms for 1.5 s, as a keyed value (`:key`) or an icon component
//             swaps its element. Per frame, the effective opacity of the word on show.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c5-base,c5-cure", cellArg = "stale,stalexit,mid,middrop,rm,keyed"] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r3 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(3));

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  window.__eff = eff;
  const busy = (ms) => { const until = performance.now() + ms; while (performance.now() < until) {} };
  window.__busy = busy;
  // A long task inside the arm: the attribute is set in the arming task, and the observer's
  // callback runs at that task's microtask checkpoint, before its frame (round 2's probe).
  window.__armBusy = (sel, ms) => {
    const d = document.querySelector(sel);
    window.__armObs?.disconnect();
    if (!ms) return;
    const obs = new MutationObserver((list) => { for (const m of list) if (m.attributeName === 'data-morphing' && d.hasAttribute('data-morphing') && m.oldValue === null) busy(ms); });
    obs.observe(d, { attributes: true, attributeFilter: ['data-morphing'], attributeOldValue: true });
    window.__armObs = obs;
  };
  window.__steady = (ms) => { window.__steadyOn = ms > 0; const loop = () => { if (!window.__steadyOn) return; busy(ms); requestAnimationFrame(loop); }; if (ms > 0) requestAnimationFrame(loop); };
  // One morph's frames. opt.busyAt maps a flagged frame's index (1 = the first frame painted
  // with data-morphing) to extra work in that frame's callback.
  window.__m = (sel, ms, opt) => new Promise((done) => {
    const d = document.querySelector(sel);
    const full = d.querySelector('.dock-layer--full'), sum = d.querySelector('.dock-layer--summary');
    const plate = d.querySelector('.dock-plate') || d;
    const all = [...full.querySelectorAll('[data-glass-dock-seat]')];
    const seats = [all[0], all[Math.floor(all.length / 2)], all[all.length - 1]].filter(Boolean);
    const seal = sum.querySelector('svg, [data-testid], span, *');
    const rows = []; const t0 = performance.now(); let last = t0, flagged = 0;
    const tick = (now) => {
      const p = plate.getBoundingClientRect();
      const mt = +(d.style.getPropertyValue('--dock-morph-t') || 'NaN'); const m = d.hasAttribute('data-morphing') ? 1 : 0;
      const so = seats.map((s) => eff(s, d));
      rows.push({ t: +(now - t0).toFixed(1), dt: +(now - last).toFixed(1), m, mt, ex: d.classList.contains('expanded') ? 1 : 0, w: +p.width.toFixed(2), sMax: Math.max(...so), sMin: Math.min(...so), seal: seal ? eff(seal, d) : null, full: eff(full, d), sum: eff(sum, d) });
      last = now;
      if (m) flagged++;
      const extra = opt && opt.busyAt && m ? opt.busyAt[flagged] : 0;
      if (extra) busy(extra);
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows });
    };
    requestAnimationFrame(tick);
  });
  window.__watch = (sel, op, get, ms) => new Promise((done) => {
    const d = document.querySelector(sel);
    const rows = []; const t0 = performance.now(); let k = 0;
    const tick = (now) => {
      if (k === 2) op(d);
      const el = get(d);
      rows.push({ t: +(now - t0).toFixed(1), k, o: el ? eff(el, d) : null });
      k++;
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows });
    };
    requestAnimationFrame(tick);
  });
  window.__exit = (which, opt) => new Promise((done) => {
    const sel = which === 'dialog' ? '[data-testid=r3-dialog]' : '[data-testid=r3-sheet]';
    const rows = []; let last = null; let k = 0; const t0 = performance.now();
    window.__r3[which](false);
    if (opt && opt.closeBusy) busy(opt.closeBusy);
    const tick = (now) => {
      const el = document.querySelector(sel); const role = document.querySelector('[role=dialog]');
      const cs = el ? getComputedStyle(el) : null;
      rows.push({ t: +(now - t0).toFixed(1), dt: last == null ? null : +(now - last).toFixed(1), role: role ? 1 : 0, o: cs ? +(+cs.opacity).toFixed(3) : null, x: el ? +el.getBoundingClientRect().left.toFixed(1) : null });
      last = now;
      if (opt && opt.holdAt && k === opt.holdAt[0]) busy(opt.holdAt[1]);
      k++;
      if ((!role && !el) || now - t0 > 3000) { done({ rows }); return; }
      requestAnimationFrame(tick);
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

function morph(rows) {
  const i0 = rows.findIndex((r) => r.m);
  if (i0 < 0) return null;
  let i1 = i0; for (let i = i0; i < rows.length; i++) if (rows[i].m) i1 = i;
  return rows.slice(Math.max(0, i0 - 1), Math.min(rows.length, i1 + 2));
}
function read(sp) {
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
async function cycle(page, opts = {}) {
  const b = await page.locator(SEL).first().boundingBox();
  const openP = page.evaluate(([s, o]) => window.__m(s, 1100, o), [SEL, opts.open ?? null]);
  await page.waitForTimeout(40);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  const open = await openP;
  await page.waitForTimeout(300);
  const closeP = page.evaluate(([s, o]) => window.__m(s, 1300, o), [SEL, opts.close ?? null]);
  await page.waitForTimeout(40);
  await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [SEL]);
  const close = await closeP;
  await page.mouse.move(1436, 896);
  await page.waitForTimeout(600);
  return { open, close };
}

async function stale(page) {
  // Where the 80 ms lands: in the arming task, in the first flagged frame's callback (so the
  // morph's second frame is the long one), and in the second's (the third is long).
  const ways = {
    arm: { arm: 80 },
    first: { open: { busyAt: { 1: 80 } }, close: { busyAt: { 1: 80 } } },
    second: { open: { busyAt: { 2: 80 } }, close: { busyAt: { 2: 80 } } },
  };
  const once = async (w) => {
    if (w.arm) await page.evaluate(([s, ms]) => window.__armBusy(s, ms), [SEL, w.arm]);
    try { return await cycle(page, w); } finally { if (w.arm) await page.evaluate(([s]) => window.__armBusy(s, 0), [SEL]); }
  };
  const out = { fresh: [], stale: [] };
  for (const [name, w] of Object.entries(ways)) {
    const { open, close } = await once(w);
    out.fresh.push({ way: name, open: read(morph(open.rows)), close: read(morph(close.rows)) });
  }
  for (const [name, w] of Object.entries(ways)) {
    for (let k = 0; k < 2; k++) {
      await page.evaluate(() => window.__steady(78));
      let slow;
      try { slow = await cycle(page); } finally { await page.evaluate(() => window.__steady(0)); }
      await page.waitForTimeout(1200);
      const { open, close } = await once(w);
      out.stale.push({ way: name, k, slowDts: read(morph(slow.open.rows))?.dts, open: read(morph(open.rows)), close: read(morph(close.rows)) });
    }
  }
  return out;
}

async function midCell(page, drop) {
  const busyAt = drop ? { 2: 20, 4: 80 } : { 4: 80 };
  const out = [];
  if (engine === "chromium") await page.evaluate(() => window.__steady(14));
  try {
    for (let k = 0; k < 3; k++) {
      const { open, close } = await cycle(page, { open: { busyAt }, close: { busyAt } });
      out.push({ k, open: read(morph(open.rows)), close: read(morph(close.rows)) });
    }
  } finally { await page.evaluate(() => window.__steady(0)); }
  return { busyAt, held60: engine === "chromium", morphs: out };
}

function fades(sp) {
  if (!sp) return null;
  const face = (k) => {
    const v = sp.map((r) => r[k]);
    let big = 0; for (let i = 1; i < v.length; i++) big = Math.max(big, Math.abs(v[i] - v[i - 1]));
    const moving = v.map((x, i) => (i > 0 && Math.abs(x - v[i - 1]) > 0.002 ? i : -1)).filter((i) => i >= 0);
    const ms = moving.length ? r3(sp[moving.at(-1)].t - sp[moving[0] - 1].t) : 0;
    return { from: v[0], to: v.at(-1), largestStep: r3(big), fadeMs: ms, frames: moving.length };
  };
  const w = sp.map((r) => r.w);
  const wMoves = w.filter((x, i) => i > 0 && Math.abs(x - w[i - 1]) > 0.1).length;
  return { flaggedFrames: sp.filter((r) => r.m).length, plateFramesMoving: wMoves, plateFrom: w[0], plateTo: w.at(-1), full: face("full"), summary: face("sum"), both: r3(Math.max(...sp.map((r) => Math.min(r.full, r.sum)))) };
}
async function rm(page) {
  const out = [];
  for (let k = 0; k < 3; k++) {
    const b = await page.locator(SEL).first().boundingBox();
    const openP = page.evaluate(([s]) => window.__m(s, 700, null), [SEL]);
    await page.waitForTimeout(60);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    const open = await openP;
    await page.waitForTimeout(200);
    const closeP = page.evaluate(([s]) => window.__m(s, 700, null), [SEL]);
    await page.waitForTimeout(60);
    await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [SEL]);
    const close = await closeP;
    await page.mouse.move(1436, 896);
    await page.waitForTimeout(600);
    // The whole window: under reduced motion the flag may never paint.
    const span = (rows) => { const i = rows.findIndex((r, j) => j > 0 && (Math.abs(r.w - rows[j - 1].w) > 0.1 || Math.abs(r.full - rows[j - 1].full) > 0.002)); return i < 0 ? rows.slice(0, 2) : rows.slice(Math.max(0, i - 1), i + 30); };
    out.push({ k, open: fades(span(open.rows)), close: fades(span(close.rows)) });
  }
  return out;
}

const FOLD = "[data-testid=r2-fold]";
async function keyed(page) {
  await page.waitForTimeout(300);
  const state = await page.evaluate(([s]) => { const d = document.querySelector(s); return { collapsed: d.classList.contains("collapsed"), summary: d.getAttribute("data-summary") }; }, [FOLD]);
  // A word that is there first, so the swaps are what is read, not its arrival.
  await page.evaluate(([s]) => { const d = document.querySelector(s); const host = d.querySelector('[data-testid=r2-sum]').parentElement; const n = document.createElement('span'); n.className = 'c4-key'; n.textContent = 'Frame 0'; host.append(n); }, [FOLD]);
  await page.waitForTimeout(600);
  const res = await page.evaluate(([s]) => window.__watch(s, (d) => {
    let i = 0;
    const id = setInterval(() => { const old = d.querySelector('.c4-key'); const n = document.createElement('span'); n.className = 'c4-key'; n.textContent = 'Frame ' + (++i); old.replaceWith(n); if (i >= 15) clearInterval(id); }, 100);
  }, (d) => d.querySelector('.c4-key'), 1700), [FOLD]);
  const rows = res.rows.filter((r) => r.k >= 3 && r.o != null);
  let fall = 0, dips = 0; for (let i = 1; i < rows.length; i++) { fall = Math.max(fall, rows[i - 1].o - rows[i].o); if (rows[i].o < 0.5 && rows[i - 1].o >= 0.5) dips++; }
  return { state, lowest: Math.min(...rows.map((r) => r.o)), framesUnderHalf: rows.filter((r) => r.o < 0.5).length, frames: rows.length, largestFall: r3(fall), dipsUnderHalf: dips, series: rows.slice(0, 30).map((r) => r.o) };
}

async function stalexit(page) {
  const out = { fresh: [], stale: [] };
  const readExit = (which, rows) => {
    if (which === "dialog") {
      const o = rows.map((r) => r.o).filter((v) => v != null);
      let big = 0; for (let i = 1; i < o.length; i++) big = Math.max(big, Math.abs(o[i] - o[i - 1]));
      return { first: r3(o.length ? 1 - o[0] : null), largest: r3(big), frames: rows.length, dts: rows.slice(1, 5).map((r) => r.dt) };
    }
    const x = rows.map((r) => r.x).filter((v) => v != null);
    const travel = Math.max(1, Math.abs((x.at(-1) ?? 0) - (x[0] ?? 0)), 300);
    const rest = x[0];
    let big = 0; for (let i = 1; i < x.length; i++) big = Math.max(big, Math.abs(x[i] - x[i - 1]));
    return { firstPx: x.length > 1 ? r3(x[1] - rest) : null, largestPx: r3(big), xs: x.slice(0, 8), frames: rows.length, dts: rows.slice(1, 5).map((r) => r.dt) };
  };
  const hold = { holdAt: [0, 80] };
  for (const which of ["dialog", "sheet"]) {
    for (let k = 0; k < 2; k++) {
      await page.evaluate((w) => window.__r3[w](true), which);
      await page.waitForTimeout(1600);
      const res = await page.evaluate(([w, o]) => window.__exit(w, o), [which, hold]);
      out.fresh.push({ which, k, ...readExit(which, res.rows) });
      await page.waitForTimeout(500);
    }
    for (let k = 0; k < 2; k++) {
      await page.evaluate(() => window.__steady(78));
      try {
        await page.evaluate((w) => window.__r3[w](true), which);
        await page.waitForTimeout(1600);
      } finally { await page.evaluate(() => window.__steady(0)); }
      await page.waitForTimeout(1000);
      const res = await page.evaluate(([w, o]) => window.__exit(w, o), [which, hold]);
      out.stale.push({ which, k, ...readExit(which, res.rows) });
      await page.waitForTimeout(500);
    }
  }
  return out;
}

// The clocks glass gives four of the lines item 6 moved, read from the computed style: an
// overlay's and a menu's reveal, a press under `.motion-calm`, and the disclosure chevron. Read
// as glass's own page has them, and with every `-settle` zeroed as Home Assistant's
// reduced-motion arm does.
async function clocks(page) {
  // The pace keys a frame by its time: does a frame callback's timestamp equal the timeline's?
  const tl = await page.evaluate(() => new Promise((done) => { const out = []; const tick = (ts) => { out.push(+(ts - document.timeline.currentTime).toFixed(4)); if (out.length < 12) requestAnimationFrame(tick); else done(out); }; requestAnimationFrame(tick); }));
  const read = await page.evaluate(() => {
    const host = document.createElement("div");
    host.innerHTML = '<div class="glass-reveal" data-reveal="overlay" data-state="open">o</div><div class="glass-reveal" data-reveal="menu" data-state="open">m</div><div class="motion-calm"><button class="button">b</button></div><span class="transition-disclosure">c</span>';
    document.body.append(host);
    const read = () => {
      const pick = (el, prop) => { const cs = getComputedStyle(el); const names = cs.transitionProperty.split(",").map((s) => s.trim()); const durs = cs.transitionDuration.split(",").map((s) => s.trim()); const i = names.indexOf(prop); return i < 0 ? (names[0] === "all" ? durs[0] : null) : durs[i % durs.length]; };
      const [ov, menu, calm, chev] = [host.children[0], host.children[1], host.children[2].firstElementChild, host.children[3]];
      return { overlayOpacity: pick(ov, "opacity"), menuOpacity: pick(menu, "opacity"), calmPressScale: pick(calm, "scale"), chevronRotate: pick(chev, "rotate") };
    };
    const asGlass = read();
    const root = document.documentElement;
    for (const n of ["press", "present", "dock", "panel", "bloom", "world"]) root.style.setProperty(`--spring-${n}-settle`, "0s");
    const settleZeroed = read();
    host.remove();
    return { asGlass, settleZeroed };
  });
  return { ...read, rafMinusTimeline: tl };
}

const CELLS = {
  prm: ["fourier-dock", clocks, "reduce"],
  prmoff: ["fourier-dock", clocks],
  stale: ["fourier-dock", stale],
  stalexit: ["r3-exit", stalexit],
  mid: ["fourier-dock", (p) => midCell(p, false)],
  middrop: ["fourier-dock", (p) => midCell(p, true)],
  rm: ["fourier-dock", rm, "reduce"],
  keyed: ["r2-fold", keyed],
};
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
