// probe.mjs <engine> <out.json> [trees=r7-base,r7-cure]: round 7's cells, the lines of glass
// that played a spring curve over a length that was not its own clock, as each tree writes them.
//   ghost    the sortable ghost's landing, on a real SortableList (page r7-sort): the probe drags
//            the first row two rows down and lets go 20 px short of the slot, and the page reads
//            the ghost every frame until it leaves: its opacity, `data-done`, and every
//            `transitionend` that reaches it (its property and its element).
//   vt       the `.gl-list-item` view-transition default, as its group rule writes it
//            (`var(--vt-duration, var(--spring-present-duration))` and
//            `var(--vt-ease, var(--spring-present))`), on an opacity animation.
//   turn     the deck's flat push (page r7-turn at 390 x 844, where the flat-push arm applies):
//            the entering slide's translation every frame after a turn.
//   cascade  `.scroll-cascade > *`, scroll-driven: the child's opacity at each step of its entry.
// Three runs per cell per tree. One browser per run, a context per tree and cell, each page,
// context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "r7-base,r7-cure", cellArg = "ghost,vt,turn,cascade"] = process.argv.slice(2);
const trees = treeArg.split(",");
const cells = cellArg.split(",");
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

async function open(ctx, tree, c) {
  const page = await ctx.newPage();
  await page.goto(`http://${tree}.test/slim/?c=${c}&scheme=light`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__animReady === true, null, { timeout: 20000 });
  await page.waitForTimeout(500);
  return page;
}

// A series of { t, p } (p: progress 0..1): the first frame, the largest change in one frame and
// within 16.7 ms, the times to half and nine tenths, and the first frame intervals.
function series(rows) {
  let maxStep = 0, maxWin = 0, stepAt = null;
  for (let i = 1; i < rows.length; i++) {
    const d = Math.abs(rows[i].p - rows[i - 1].p);
    if (d > maxStep) { maxStep = d; stepAt = { t: rows[i].t, dt: +(rows[i].t - rows[i - 1].t).toFixed(1) }; }
  }
  for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length && rows[j].t - rows[i].t <= 17.2; j++) maxWin = Math.max(maxWin, Math.abs(rows[j].p - rows[i].p));
  const at = (lv) => rows.find((r) => r.p >= lv)?.t ?? null;
  return {
    first: rows[1]?.p ?? null, maxStep: +maxStep.toFixed(3), stepAt, max16_7: +maxWin.toFixed(3),
    half: at(0.5), ninety: at(0.9), end: at(0.999),
    dts: rows.slice(1, 10).map((r, k) => +(r.t - rows[k].t).toFixed(1)),
  };
}

// ── ghost ──────────────────────────────────────────────────────────────────────────────
const GHOST_REC = `() => {
  const rec = { frames: [], ends: [], t0: performance.now() };
  window.__r7rec = rec;
  document.addEventListener('transitionend', (e) => {
    const g = e.target.closest && e.target.closest('.sortable-ghost');
    if (g) rec.ends.push({ t: +(performance.now() - rec.t0).toFixed(1), prop: e.propertyName, self: e.target === g, cls: String(e.target.className).slice(0, 40) });
  }, true);
  const tick = (now) => {
    const g = document.querySelector('.sortable-ghost');
    rec.frames.push({ t: +(now - rec.t0).toFixed(1), on: !!g, o: g ? +parseFloat(getComputedStyle(g).opacity).toFixed(4) : null, done: g ? g.hasAttribute('data-done') : null, lift: g ? g.hasAttribute('data-lift') : null });
    if (now - rec.t0 < 4000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}`;

async function ghostRun(page, short, fling = false) {
  await page.evaluate(`(${GHOST_REC})()`);
  const h = await page.locator('[data-row="r0"] .sortable-handle').boundingBox();
  const r2 = await page.locator('[data-row="r2"]').boundingBox();
  const r0 = await page.locator('[data-row="r0"]').boundingBox();
  const x = h.x + h.width / 2, y = h.y + h.height / 2;
  const dy = r2.y - r0.y - short;
  await page.mouse.move(x, y);
  await page.mouse.down();
  if (fling) {
    // a fling: the row is let go while it still travels toward the slot, 60 px short of it
    for (let k = 1; k <= 12; k++) { await page.mouse.move(x, y + ((dy - 40) * k) / 12); await page.waitForTimeout(k < 10 ? 16 : 4); }
  } else {
    for (let k = 1; k <= 12; k++) { await page.mouse.move(x, y + (dy * k) / 12); await page.waitForTimeout(16); }
    await page.waitForTimeout(150);
  }
  await page.mouse.up();
  await page.waitForTimeout(1500);
  const rec = await page.evaluate(() => window.__r7rec);
  const f = rec.frames;
  const iDone = f.findIndex((r) => r.done);
  const iGone = iDone < 0 ? -1 : f.findIndex((r, k) => k > iDone && !r.on);
  if (iDone < 0 || iGone < 0) return { error: "no landing read", frames: f.length };
  const fade = f.slice(iDone - 1, iGone).map((r) => ({ t: r.t - f[iDone - 1].t, p: 1 - r.o }));
  const s = series(fade);
  const last = f[iGone - 1];
  const tDone = f[iDone].t;
  const iLand = f.findIndex((r, k) => k > 0 && f[k - 1].lift && !r.lift);
  return {
    shortPx: short,
    flightMs: iLand < 0 ? null : +(f[iDone].t - f[iLand].t).toFixed(1),
    doneAtMs: +(tDone - f[0].t).toFixed(1),
    removedAfterDoneMs: +(f[iGone].t - f[iDone - 1].t).toFixed(1),
    opacityBeforeRemoval: last.o,
    cutAtRemoval: last.o,
    fade: s,
    endsAfterDone: rec.ends.filter((e) => e.t >= f[iDone - 1].t - 1).map((e) => ({ ...e, t: +(e.t - f[iDone - 1].t).toFixed(1) })),
  };
}

// ── vt ─────────────────────────────────────────────────────────────────────────────────
const VT_RUN = `() => new Promise((done) => {
  if (!document.getElementById('r7kf')) { const s = document.createElement('style'); s.id = 'r7kf'; s.textContent = '@keyframes r7vt { from { opacity: 0 } to { opacity: 1 } }'; document.head.appendChild(s); }
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;top:40px;left:40px;width:120px;height:40px;background:#888;z-index:9;opacity:0';
  document.body.appendChild(el);
  const probe = document.createElement('i'); document.body.appendChild(probe);
  probe.style.animationDuration = 'var(--vt-duration, var(--spring-present-duration))';
  probe.style.animationTimingFunction = 'var(--vt-ease, var(--spring-present))';
  const cs = getComputedStyle(probe); const clock = { duration: cs.animationDuration, ease: cs.animationTimingFunction.slice(0, 60) }; probe.remove();
  requestAnimationFrame(() => requestAnimationFrame((t0) => {
    const rows = [{ t: 0, p: 0 }];
    el.style.animation = 'r7vt var(--vt-duration, var(--spring-present-duration)) var(--vt-ease, var(--spring-present)) both';
    const tick = (now) => {
      rows.push({ t: +(now - t0).toFixed(2), p: +parseFloat(getComputedStyle(el).opacity).toFixed(4) });
      if (now - t0 < 600) requestAnimationFrame(tick); else { el.remove(); done({ rows, clock }); }
    };
    requestAnimationFrame(tick);
  }));
})`;

// ── turn ───────────────────────────────────────────────────────────────────────────────
const TURN_RUN = `() => new Promise((done) => {
  const b = document.querySelector('[data-r7="' + (window.__r7turnB ? 'a' : 'b') + '"]');
  window.__r7turnB = !window.__r7turnB;
  const tx = () => { const v = getComputedStyle(b).transform; if (v === 'none') return 0; const m = v.match(/matrix(3d)?\\(([^)]*)\\)/); const a = m[2].split(',').map(Number); return m[1] ? a[12] : a[4]; };
  const probe = document.createElement('i'); b.appendChild(probe); probe.style.transitionDuration = 'var(--turn-dur)'; const dur = getComputedStyle(probe).transitionDuration; probe.remove();
  const x0 = tx();
  requestAnimationFrame((t0) => {
    const rows = [{ t: 0, p: 0 }];
    window.__r7.turn();
    const tick = (now) => {
      rows.push({ t: +(now - t0).toFixed(2), p: x0 === 0 ? 1 : +(1 - tx() / x0).toFixed(4) });
      if (now - t0 < 1100) requestAnimationFrame(tick); else done({ rows, x0, dur });
    };
    requestAnimationFrame(tick);
  });
})`;

// ── cascade ────────────────────────────────────────────────────────────────────────────
const CASCADE_RUN = `async () => {
  const ok = CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: entry');
  document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'visible'; document.body.style.height = 'auto';
  const wrap = document.createElement('div'); wrap.style.cssText = 'position:relative;height:4000px';
  const casc = document.createElement('div'); casc.className = 'scroll-cascade'; casc.style.cssText = 'position:absolute;top:2000px;left:40px;width:300px';
  const child = document.createElement('div'); child.style.cssText = 'height:200px;background:#888'; casc.appendChild(child); wrap.appendChild(casc); document.body.appendChild(wrap);
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const probe = document.createElement('i'); document.body.appendChild(probe); probe.style.width = 'var(--scroll-cascade-range-end)'; const rangeEnd = getComputedStyle(probe).width; probe.remove();
  await frame();
  const vh = innerHeight, H = 200, top0 = child.getBoundingClientRect().top + scrollY;
  const rows = [];
  for (let e = 0; e <= 0.8001; e += 0.02) {
    scrollTo(0, top0 + e * H - vh);
    await frame();
    const r = child.getBoundingClientRect();
    rows.push({ entry: +((vh - r.top) / H).toFixed(4), p: +parseFloat(getComputedStyle(child).opacity).toFixed(4) });
  }
  wrap.remove(); scrollTo(0, 0);
  return { ok, rangeEnd, rows };
}`;

const res = { engine, trees, cells, started: new Date().toISOString(), out: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    res.out[tree] = {};
    for (const cell of cells) {
      const portrait = cell === "turn";
      const ctx = await browser.newContext({ viewport: portrait ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: 2 });
      try {
        await route(ctx, tree);
        const runs = [];
        if (cell === "ghost") {
          for (const [short, fling] of [[20, false], [20, false], [20, false], [4, false], [4, false], [4, false], [20, true], [20, true], [20, true]]) {
            const page = await open(ctx, tree, "r7-sort");
            try { runs.push({ fling, ...(await ghostRun(page, short, fling)) }); } finally { await page.close(); }
          }
        } else {
          const page = await open(ctx, tree, cell === "turn" ? "r7-turn" : "fourier-dock");
          try {
            for (let k = 0; k < 3; k++) {
              if (cell === "vt") { const { rows, clock } = await page.evaluate(`(${VT_RUN})()`); runs.push({ clock, ...series(rows) }); }
              if (cell === "turn") { const { rows, x0, dur } = await page.evaluate(`(${TURN_RUN})()`); runs.push({ x0, dur, ...series(rows) }); }
              if (cell === "cascade") { runs.push(await page.evaluate(`(${CASCADE_RUN})()`)); }
              await page.waitForTimeout(400);
            }
          } finally { await page.close(); }
        }
        res.out[tree][cell] = runs;
      } finally { await ctx.close(); }
    }
  }
} finally {
  await browser.close();
}
res.ended = new Date().toISOString();
writeFileSync(outPath, JSON.stringify(res, null, 1));
for (const tree of trees) for (const cell of cells) {
  const runs = res.out[tree]?.[cell] ?? [];
  for (const r of runs) {
    if (cell === "cascade") { const half = r.rows.find((x) => x.p >= 0.5), nine = r.rows.find((x) => x.p >= 0.9); console.log(`${engine} ${tree} cascade ok=${r.ok} range=${r.rangeEnd} half@entry ${half?.entry} 0.9@entry ${nine?.entry}`); continue; }
    if (r.error) { console.log(`${engine} ${tree} ${cell} ${r.error}`); continue; }
    const s = cell === "ghost" ? r.fade : r;
    console.log(`${engine} ${tree} ${cell} ${cell === "ghost" ? `${r.fling ? "fling " : ""}short ${r.shortPx} flight ${r.flightMs} done@${r.doneAtMs} removed+${r.removedAfterDoneMs} cut ${r.cutAtRemoval} ends ${JSON.stringify(r.endsAfterDone.map((e) => e.prop + (e.self ? "" : "(row)") + "@" + e.t))}` : r.clock ? JSON.stringify(r.clock) : `x0 ${r.x0} dur ${r.dur}`} | first ${s.first} max/frame ${s.maxStep} at ${JSON.stringify(s.stepAt)} max/16.7 ${s.max16_7} half ${s.half} 0.9 ${s.ninety} end ${s.end} dts ${s.dts.join(" ")}`);
  }
}
