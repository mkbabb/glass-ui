// probe.mjs <engine> <out.json> [trees=r2-base,r1-cure,r2-cure] [cells=cpu,long,reverse,insert]
// The second challenge's round 2 (build). Each tree's slim page (tools/root/slim, built by
// its build.sh) is served from its slim-dist through page.route (no server). One browser
// per run, a context per cell, each page, context and the browser closed in a finally.
// The cpu, reverse and insert cells follow the round-1 critic's (tools/critique2/probe.mjs).
//   cpu      the fourier repro at 1440, 6 opens and 6 closes on a freshly loaded page.
//            Chromium runs under a 4x CPU throttle; WebKit runs as the machine is.
//   long     the fourier repro at 1440, both engines, no throttle: a task of 80 ms is run
//            (a) inside the task that arms each morph (on `data-morphing` appearing) and
//            (b) in the morph's second frame. 3 opens and 3 closes each.
//            Per morph (cpu and long): the frame intervals at its start, each face's largest
//            change in one frame (the strongest and weakest run seat, and the seal), the
//            plate's largest one-frame share of its travel, and the two faces together.
//   reverse  the fourier repro: an open reversed by Escape once the scalar passes 0.35, and
//            a close reversed by a press on the seal once it passes 0.35, each dispatched
//            from its own task. The plate's width steps from the frame it fired in.
//   insert   the fold page folded at rest. (1) a node added beside the summary's text, then
//            removed: the text that stayed, and the node that arrived; (2) the text changed;
//            (3) the summary emptied, then filled; (4) a node added, then the dock opened
//            60 ms later: the node through the open; (5) a node that brings its own entrance
//            (a scale animation, as Home Assistant's dot blooms in): its opacity; (6) a node
//            that fades itself in as a Vue <Transition> does (colour's seal glyph).
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "r2-base,r1-cure,r2-cure", cellArg = "cpu,long,reverse,insert"] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r3 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(3));

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  window.__eff = eff;
  const busy = (ms) => { const until = performance.now() + ms; while (performance.now() < until) {} };
  // A long task inside the arm: the attribute is set in the arming task, and the observer's
  // callback runs at that task's microtask checkpoint, before its frame.
  window.__armBusy = (sel, ms) => {
    const d = document.querySelector(sel);
    window.__armObs?.disconnect();
    if (!ms) return;
    const obs = new MutationObserver((list) => { for (const m of list) if (m.attributeName === 'data-morphing' && d.hasAttribute('data-morphing') && m.oldValue === null) busy(ms); });
    obs.observe(d, { attributes: true, attributeFilter: ['data-morphing'], attributeOldValue: true });
    window.__armObs = obs;
  };
  window.__m = (sel, ms, opt) => new Promise((done) => {
    const d = document.querySelector(sel);
    const full = d.querySelector('.dock-layer--full'), sum = d.querySelector('.dock-layer--summary');
    const plate = d.querySelector('.dock-plate') || d;
    const all = [...full.querySelectorAll('[data-glass-dock-seat]')];
    const seats = [all[0], all[Math.floor(all.length / 2)], all[all.length - 1]].filter(Boolean);
    const seal = sum.querySelector('svg, [data-testid], span, *');
    const rows = []; const t0 = performance.now(); let last = t0, fired = null, flagged = 0;
    const tick = (now) => {
      const p = plate.getBoundingClientRect(); const s0 = seats[0].getBoundingClientRect();
      const mt = +(d.style.getPropertyValue('--dock-morph-t') || 'NaN'); const m = d.hasAttribute('data-morphing') ? 1 : 0;
      const so = seats.map((s) => eff(s, d));
      rows.push({ t: +(now - t0).toFixed(1), dt: +(now - last).toFixed(1), m, mt, ex: d.classList.contains('expanded') ? 1 : 0, w: +p.width.toFixed(2), x0: +(s0.left + s0.width / 2).toFixed(2), sMax: Math.max(...so), sMin: Math.min(...so), seal: seal ? eff(seal, d) : null });
      last = now;
      if (m) flagged++;
      if (opt && opt.busySecond && m && flagged === 2) busy(opt.busySecond);
      const trig = opt && opt.trig;
      if (trig && !fired && m && mt >= trig.at) {
        fired = { t: +(now - t0).toFixed(1), mt };
        // From its own task, as a key or a press arrives, not inside this frame's callback.
        setTimeout(() => {
          if (trig.act === 'escape') { const s = all[0]; s.focus({ preventScroll: true }); s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }
          else { sum.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse', isPrimary: true, button: 0 })); sum.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse', isPrimary: true, button: 0 })); sum.click(); }
        }, 0);
      }
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows, fired });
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

/** One morph's rows: the frame before the first flagged frame through the frame after the last. */
function morph(rows) {
  const i0 = rows.findIndex((r) => r.m);
  if (i0 < 0) return null;
  let i1 = i0; for (let i = i0; i < rows.length; i++) if (rows[i].m) i1 = i;
  return rows.slice(Math.max(0, i0 - 1), Math.min(rows.length, i1 + 2));
}
function read(sp) {
  if (!sp) return null;
  const step = (k) => { let big = 0, at = null, dt = null; for (let i = 1; i < sp.length; i++) { const a = sp[i - 1][k], b = sp[i][k]; if (a == null || b == null) continue; const v = Math.abs(b - a); if (v > big) (big = v), (at = i - 1), (dt = sp[i].dt); } return { max: r3(big), frame: at, dt }; };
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
    plate: { maxShare: r3(plateBig), frame: plateAt, dt: plateDt },
    both: r3(Math.max(...sp.map((r) => Math.min(r.seal ?? 0, r.sMax)))),
  };
}

const SEL = "[data-testid=fourier-dock]";
async function cycle(page, closeHow, opts = {}) {
  const b = await page.locator(SEL).first().boundingBox();
  const openP = page.evaluate(([s, o]) => window.__m(s, 1000, o), [SEL, opts.open ?? null]);
  await page.waitForTimeout(40);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  const open = await openP;
  await page.waitForTimeout(300);
  const closeP = page.evaluate(([s, o]) => window.__m(s, 1200, o), [SEL, opts.close ?? null]);
  await page.waitForTimeout(40);
  if (closeHow === "escape") {
    await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [SEL]);
  }
  const close = await closeP;
  await page.mouse.move(1436, 896);
  await page.waitForTimeout(600);
  return { open, close };
}

async function cpu(page, ctx) {
  let cdp = null;
  if (engine === "chromium") { cdp = await ctx.newCDPSession(page); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 }); }
  const out = [];
  try {
    for (let k = 0; k < 6; k++) {
      const { open, close } = await cycle(page, "escape");
      out.push({ k, open: read(morph(open.rows)), close: read(morph(close.rows)) });
    }
  } finally { if (cdp) { await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }).catch(() => {}); await cdp.detach().catch(() => {}); } }
  return { throttle: engine === "chromium" ? 4 : 1, morphs: out };
}

async function long(page) {
  const out = { arm: [], second: [] };
  await page.evaluate(([s]) => window.__armBusy(s, 80), [SEL]);
  for (let k = 0; k < 3; k++) {
    const { open, close } = await cycle(page, "escape");
    out.arm.push({ k, open: read(morph(open.rows)), close: read(morph(close.rows)) });
  }
  await page.evaluate(([s]) => window.__armBusy(s, 0), [SEL]);
  for (let k = 0; k < 3; k++) {
    const { open, close } = await cycle(page, "escape", { open: { busySecond: 80 }, close: { busySecond: 80 } });
    out.second.push({ k, open: read(morph(open.rows)), close: read(morph(close.rows)) });
  }
  return { busyMs: 80, morphs: out };
}

async function reverse(page) {
  const series = (sp) => sp ? sp.map((r) => ({ t: r.t, dt: r.dt, m: r.m, mt: r.mt, ex: r.ex, w: r.w, x0: r.x0, sMax: r.sMax, seal: r.seal })) : null;
  const o = await cycle(page, "escape", { open: { trig: { at: 0.35, act: "escape" } } });
  await page.waitForTimeout(800);
  const b = await page.locator(SEL).first().boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(900);
  const closeP = page.evaluate(([s]) => window.__m(s, 1400, { trig: { at: 0.35, act: "expand" } }), [SEL]);
  await page.waitForTimeout(40);
  await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [SEL]);
  const c = await closeP;
  const ro = morph(o.open.rows), rc = morph(c.rows);
  // The plate's width steps from the reversal on: the stall and the lurch.
  const after = (sp, fired) => {
    if (!sp || !fired) return null;
    const i = sp.findIndex((r) => r.t >= fired.t);
    const w = sp.slice(Math.max(0, i - 1), i + 6).map((r) => r.w);
    return w.slice(1).map((x, j) => r3(x - w[j]));
  };
  return {
    openReversed: { fired: o.open.fired, read: read(ro), widthStepsFromReversal: after(ro, o.open.fired), series: series(ro) },
    closeReversed: { fired: c.fired, read: read(rc), widthStepsFromReversal: after(rc, c.fired), series: series(rc) },
  };
}

async function insert(page) {
  const sel = "[data-testid=r2-fold]";
  await page.waitForTimeout(400);
  const state = () => page.evaluate(([s]) => { const d = document.querySelector(s); return { collapsed: d.classList.contains("collapsed"), morphing: d.hasAttribute("data-morphing") }; }, [sel]);
  const before = await state();
  // Runs `op` in the third frame and reads, per frame, the text that stayed (`stay`) and what
  // arrived (`got`), as effective opacities.
  const run = (op, ms = 600) => page.evaluate(([s, op, ms]) => new Promise((done) => {
    const d = document.querySelector(s);
    const rows = []; const t0 = performance.now(); let k = 0, t1 = null;
    const tick = (now) => {
      if (k === 2) {
        t1 = now;
        const text = d.querySelector("[data-testid=r2-sum]");
        if (op === "add" || op === "add-open") { const dot = document.createElement("span"); dot.className = "r3-dot"; dot.textContent = "•"; text.parentElement.append(dot); }
        else if (op === "add-ownfade") {
          // As a Vue <Transition> enters: lands at 0 with a transition, lifted to 1 a frame later.
          const dot = document.createElement("span"); dot.className = "r3-dot"; dot.textContent = "•"; dot.style.cssText = "display:inline-block;opacity:0;transition:opacity 200ms ease-out"; text.parentElement.append(dot);
          requestAnimationFrame(() => requestAnimationFrame(() => { dot.style.opacity = "1"; }));
        }
        else if (op === "add-own") {
          if (!document.getElementById("r3-bloom")) { const st = document.createElement("style"); st.id = "r3-bloom"; st.textContent = "@keyframes r3-bloom { from { scale: 0; } } .r3-own { display: inline-block; animation: r3-bloom 300ms both; }"; document.head.append(st); }
          const dot = document.createElement("span"); dot.className = "r3-dot r3-own"; dot.textContent = "•"; text.parentElement.append(dot);
        }
        else if (op === "remove") d.querySelector(".r3-dot")?.remove();
        else if (op === "text") window.__r2.setSummary("Page two");
        else if (op === "empty") window.__r2.setSummary("");
        else if (op === "fill") window.__r2.setSummary("Page three");
        if (op === "add-open") setTimeout(() => d.dispatchEvent(new MouseEvent("mouseenter")), 60);
      }
      const text = d.querySelector("[data-testid=r2-sum]"), dot = d.querySelector(".r3-dot");
      rows.push({ t: +(now - t0).toFixed(1), k, stay: text ? window.__eff(text, d) : null, got: dot ? window.__eff(dot, d) : null, m: d.hasAttribute("data-morphing") ? 1 : 0 });
      k++;
      if (now - t0 < ms) requestAnimationFrame(tick); else done({ rows, t1: t1 == null ? null : +(t1 - t0).toFixed(1) });
    };
    requestAnimationFrame(tick);
  }), [sel, op, ms]);
  // From the frame after the change: the change runs inside a frame callback, and what it
  // starts (an observer's fade) is set before that frame paints but after this read.
  const after = (res, key) => res.rows.filter((r) => r.k >= 3 && r[key] != null);
  const shape = (res, key) => {
    const rows = after(res, key);
    if (!rows.length) return null;
    const low = Math.min(...rows.map((r) => r[key]));
    const under = rows.filter((r) => r[key] < 0.99);
    let up = 0, down = 0;
    for (let i = 1; i < rows.length; i++) { const v = rows[i][key] - rows[i - 1][key]; if (v > up) up = v; if (-v > down) down = -v; }
    const full = rows.find((r) => r[key] >= 0.99);
    return { first: rows[0][key], lowest: low, framesUnder: under.length, msToFull: full ? r3(full.t - res.t1) : null, largestRise: r3(up), largestFall: r3(down), series: rows.slice(0, 14).map((r) => r[key]) };
  };
  const add = await run("add");
  await page.waitForTimeout(400);
  const remove = await run("remove");
  await page.waitForTimeout(400);
  const text = await run("text");
  await page.waitForTimeout(400);
  const empty = await run("empty", 200);
  await page.waitForTimeout(300);
  const fill = await run("fill");
  await page.waitForTimeout(400);
  const addOpen = await run("add-open", 700);
  await page.waitForTimeout(600);
  // Fold it again (Escape from a seat, as the cycles close), clear the dots, and add one that
  // brings its own entrance.
  await page.evaluate(([s]) => { const d = document.querySelector(s); d.dispatchEvent(new MouseEvent("mouseleave")); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat?.focus({ preventScroll: true }); seat?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [sel]);
  await page.waitForTimeout(900);
  await page.evaluate(([s]) => document.querySelectorAll(`${s} .r3-dot`).forEach((n) => n.remove()), [sel]);
  await page.waitForTimeout(400);
  const ownState = await state();
  const own = await run("add-own");
  await page.waitForTimeout(400);
  await page.evaluate(([s]) => document.querySelectorAll(`${s} .r3-dot`).forEach((n) => n.remove()), [sel]);
  await page.waitForTimeout(400);
  const ownFade = await run("add-ownfade");
  return {
    state: before,
    add: { stayed: shape(add, "stay"), arrived: shape(add, "got") },
    remove: { stayed: shape(remove, "stay") },
    text: { changed: shape(text, "stay") },
    fill: { arrived: shape(fill, "stay") },
    addThenOpen: { arrived: shape(addOpen, "got"), morphFrames: addOpen.rows.filter((r) => r.m).length },
    ownEntrance: { state: ownState, stayed: shape(own, "stay"), arrived: shape(own, "got") },
    ownFade: { stayed: shape(ownFade, "stay"), arrived: shape(ownFade, "got") },
  };
}

const CELLS = { cpu: ["fourier-dock", cpu], long: ["fourier-dock", long], reverse: ["fourier-dock", reverse], insert: ["r2-fold", insert] };
const res = { engine, trees, cells: {} };
const browser = await pw[engine].launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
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
