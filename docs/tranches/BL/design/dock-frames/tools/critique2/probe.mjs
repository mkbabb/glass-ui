// probe.mjs <engine> <out.json> [trees=c2-base,c2-cure] [cells=cpu,reverse,insert]
// The second challenge's critic, round 1. Each tree's slim page (tools/root/slim, built by
// its build.sh) is served from its slim-dist through page.route (no server). One browser
// per run, a context per cell, each page, context and the browser closed in a finally.
//   cpu      the fourier repro, 6 opens and 6 closes on a freshly loaded page. Chromium runs
//            under a 4x CPU throttle; WebKit runs as the machine is. Per morph: its first
//            frame intervals, each face's largest change in one frame (the strongest and
//            weakest run seat, and the seal), the plate's largest one-frame share of its
//            travel, and the two faces together (min of seal and strongest seat).
//   reverse  the fourier repro: an open reversed by Escape once the scalar passes 0.35, and
//            a close reversed by a press on the seal once it passes 0.35. Per frame: the
//            faces, the plate's width and the first seat's centre; their largest one-frame
//            changes.
//   insert   the fold page (tools/second/mounts/r2-fold.vue) folded at rest: a node is added
//            beside the summary's own text and then removed, as a site's `v-if` mark would
//            be. The text that did not change: its lowest opacity, frames under 0.99.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c2-base,c2-cure", cellArg = "cpu,reverse,insert"] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r2 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(3));

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  window.__eff = eff;
  window.__c2 = (sel, ms, trig) => new Promise((done) => {
    const d = document.querySelector(sel);
    const full = d.querySelector('.dock-layer--full'), sum = d.querySelector('.dock-layer--summary');
    const plate = d.querySelector('.dock-plate') || d;
    const all = [...full.querySelectorAll('[data-glass-dock-seat]')];
    const seats = [all[0], all[Math.floor(all.length / 2)], all[all.length - 1]].filter(Boolean);
    const seal = sum.querySelector('svg, [data-testid], span, *');
    const rows = []; const t0 = performance.now(); let last = t0, fired = null;
    const tick = (now) => {
      const p = plate.getBoundingClientRect(); const s0 = seats[0].getBoundingClientRect();
      const mt = +(d.style.getPropertyValue('--dock-morph-t') || 'NaN'); const m = d.hasAttribute('data-morphing') ? 1 : 0;
      const so = seats.map((s) => eff(s, d));
      rows.push({ t: +(now - t0).toFixed(1), dt: +(now - last).toFixed(1), m, mt, ex: d.classList.contains('expanded') ? 1 : 0, w: +p.width.toFixed(2), x0: +(s0.left + s0.width / 2).toFixed(2), sMax: Math.max(...so), sMin: Math.min(...so), seal: seal ? eff(seal, d) : null });
      last = now;
      if (trig && !fired && m && mt >= trig.at) {
        fired = { t: +(now - t0).toFixed(1), mt };
        if (trig.act === 'escape') { const s = all[0]; s.focus({ preventScroll: true }); s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }
        else { sum.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse', isPrimary: true, button: 0 })); sum.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse', isPrimary: true, button: 0 })); sum.click(); }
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

/** One morph's rows: the first flagged frame through the frame after the last. */
function morph(rows) {
  const i0 = rows.findIndex((r) => r.m);
  if (i0 < 0) return null;
  let i1 = i0; for (let i = i0; i < rows.length; i++) if (rows[i].m) i1 = i;
  return rows.slice(Math.max(0, i0 - 1), Math.min(rows.length, i1 + 2));
}
function read(sp) {
  if (!sp) return null;
  const step = (k) => { let big = 0, at = null, dt = null; for (let i = 1; i < sp.length; i++) { const a = sp[i - 1][k], b = sp[i][k]; if (a == null || b == null) continue; const v = Math.abs(b - a); if (v > big) (big = v), (at = i - 1), (dt = sp[i].dt); } return { max: r2(big), frame: at, dt }; };
  const travel = Math.abs(sp.at(-1).w - sp[0].w) || 1;
  let plateBig = 0, plateAt = null, plateDt = null;
  for (let i = 1; i < sp.length; i++) { const v = Math.abs(sp[i].w - sp[i - 1].w) / travel; if (v > plateBig) (plateBig = v), (plateAt = i - 1), (plateDt = sp[i].dt); }
  const firstSteps = (k) => sp.slice(1, 4).map((r, i) => (r[k] == null || sp[i][k] == null ? null : r2(Math.abs(r[k] - sp[i][k]))));
  return {
    dts: sp.slice(1, 5).map((r) => r.dt),
    ms: r2(sp.at(-1).t - sp[0].t),
    sMax: step("sMax"), sMin: step("sMin"), seal: step("seal"),
    firstSteps: { sMax: firstSteps("sMax"), seal: firstSteps("seal") },
    plate: { maxShare: r2(plateBig), frame: plateAt, dt: plateDt },
    both: r2(Math.max(...sp.map((r) => Math.min(r.seal ?? 0, r.sMax)))),
  };
}

async function cycle(page, sel, closeHow, opts = {}) {
  const b = await page.locator(sel).first().boundingBox();
  const openP = page.evaluate(([s, t]) => window.__c2(s, 1000, t), [sel, opts.openTrig ?? null]);
  await page.waitForTimeout(40);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  const open = await openP;
  await page.waitForTimeout(300);
  const closeP = page.evaluate(([s, t]) => window.__c2(s, 1200, t), [sel, opts.closeTrig ?? null]);
  await page.waitForTimeout(40);
  if (closeHow === "escape") {
    await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [sel]);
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
      const { open, close } = await cycle(page, "[data-testid=fourier-dock]", "escape");
      out.push({ k, open: read(morph(open.rows)), close: read(morph(close.rows)) });
    }
  } finally { if (cdp) { await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }).catch(() => {}); await cdp.detach().catch(() => {}); } }
  return { throttle: engine === "chromium" ? 4 : 1, morphs: out };
}

async function reverse(page) {
  const sel = "[data-testid=fourier-dock]";
  const series = (sp) => sp ? sp.map((r) => ({ t: r.t, dt: r.dt, m: r.m, mt: r.mt, ex: r.ex, w: r.w, x0: r.x0, sMax: r.sMax, seal: r.seal })) : null;
  const o = await cycle(page, sel, "escape", { openTrig: { at: 0.35, act: "escape" } });
  await page.waitForTimeout(800);
  // the close, reversed: open it fully first
  const b = await page.locator(sel).first().boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(900);
  const closeP = page.evaluate(([s]) => window.__c2(s, 1400, { at: 0.35, act: "expand" }), [sel]);
  await page.waitForTimeout(40);
  await page.evaluate(([s]) => { const d = document.querySelector(s); const seat = d.querySelector('.dock-layer--full [data-glass-dock-seat]'); seat.focus({ preventScroll: true }); seat.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, [sel]);
  const c = await closeP;
  const whole = (rows) => { const i0 = rows.findIndex((r) => r.m); if (i0 < 0) return null; let i1 = i0; for (let i = i0; i < rows.length; i++) if (rows[i].m) i1 = i; return rows.slice(Math.max(0, i0 - 1), Math.min(rows.length, i1 + 2)); };
  const ro = whole(o.open.rows), rc = whole(c.rows);
  const seatDrift = (sp) => { if (!sp) return null; const v = sp.filter((r) => r.sMax > 0.02).map((r) => r.x0); return v.length > 1 ? r2(Math.max(...v) - Math.min(...v)) : 0; };
  return {
    openReversed: { fired: o.open.fired, read: read(ro), seatDrift: seatDrift(ro), series: series(ro) },
    closeReversed: { fired: c.fired, read: read(rc), seatDrift: seatDrift(rc), series: series(rc) },
  };
}

async function insert(page) {
  const sel = "[data-testid=r2-fold]";
  await page.waitForTimeout(400);
  const at = () => page.evaluate(([s]) => { const d = document.querySelector(s); return { collapsed: d.classList.contains("collapsed"), morphing: d.hasAttribute("data-morphing") }; }, [sel]);
  const before = await at();
  const run = (op) => page.evaluate(([s, op]) => new Promise((done) => {
    const d = document.querySelector(s); const sum = d.querySelector(".dock-layer--summary"); const text = d.querySelector("[data-testid=r2-sum]");
    const rows = []; const t0 = performance.now(); let k = 0;
    const tick = (now) => {
      if (k === 2) {
        if (op === "add") { const dot = document.createElement("span"); dot.className = "c2-dot"; dot.setAttribute("aria-hidden", "true"); text.parentElement.append(dot); }
        else d.querySelector(".c2-dot")?.remove();
      }
      rows.push({ t: +(now - t0).toFixed(1), o: window.__eff(text, d), pane: +getComputedStyle(sum).opacity });
      k++;
      if (now - t0 < 600) requestAnimationFrame(tick); else done(rows);
    };
    requestAnimationFrame(tick);
  }), [sel, op]);
  const shape = (rows) => { const low = Math.min(...rows.map((r) => r.o)); const under = rows.filter((r) => r.o < 0.99); return { lowest: low, framesUnder: under.length, msUnder: under.length ? r2(under.at(-1).t - under[0].t) : 0, series: rows.slice(0, 12).map((r) => r.o) }; };
  const add = await run("add");
  await page.waitForTimeout(500);
  const remove = await run("remove");
  return { before, add: shape(add), remove: shape(remove) };
}

const CELLS = { cpu: ["fourier-dock", cpu], reverse: ["fourier-dock", reverse], insert: ["r2-fold", insert] };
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
