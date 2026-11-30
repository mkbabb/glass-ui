// probe.mjs <engine> <out.json> [trees=c9-base,c9-cure] [cells]: the round-7 critic's cells on
// round 7's four lines under load, and the ghost's removal where its flight is shorter than the
// press clock. Each reads a value every frame (main thread, rAF) on the tree's slim page.
//   ghostcpu   the ghost's landing (20 px short, after a pause) under Chromium's 4x CPU throttle.
//   ghostlong  the same landing with an 80 ms task in the fade's second frame.
//   ghostzero  a drop where the ghost already stands on its slot (the row taken down 40 px and
//              brought back to where it started): the flight is skipped and the fade starts in
//              the same task as the lift's legs, all on the press clock.
//   turncpu    the deck's flat push at 390 x 844 under the 4x throttle.
//   vtcpu      the `.gl-list-item` default under the 4x throttle.
// Three runs a cell (ghost cells: three drops). One browser per run, a context per tree and cell;
// each page, context and the browser closed in finally. The throttle cells run in Chromium only.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c9-base,c9-cure", cellArg = "ghostcpu,ghostlong,ghostzero,turncpu,vtcpu"] = process.argv.slice(2);
const trees = treeArg.split(",");
const cells = cellArg.split(",").filter((c) => engine === "chromium" || !c.endsWith("cpu"));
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

function series(rows) {
  let maxStep = 0, maxWin = 0, stepAt = null;
  for (let i = 1; i < rows.length; i++) {
    const d = Math.abs(rows[i].p - rows[i - 1].p);
    if (d > maxStep) { maxStep = d; stepAt = { t: rows[i].t, dt: +(rows[i].t - rows[i - 1].t).toFixed(1) }; }
  }
  for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length && rows[j].t - rows[i].t <= 17.2; j++) maxWin = Math.max(maxWin, Math.abs(rows[j].p - rows[i].p));
  const at = (lv) => rows.find((r) => r.p >= lv)?.t ?? null;
  return { first: rows[1]?.p ?? null, maxStep: +maxStep.toFixed(3), stepAt, max16_7: +maxWin.toFixed(3), half: at(0.5), ninety: at(0.9), end: at(0.999), dts: rows.slice(1, 10).map((r, k) => +(r.t - rows[k].t).toFixed(1)) };
}

// The ghost's recorder: every frame, its opacity and attributes; every transitionend that reaches
// it. `busy` > 0 adds a task of that length in the fade's second frame.
const GHOST_REC = (busy) => `() => {
  const rec = { frames: [], ends: [], t0: performance.now(), busyAt: null };
  window.__c8rec = rec;
  document.addEventListener('transitionend', (e) => {
    const g = e.target.closest && e.target.closest('.sortable-ghost');
    if (g) rec.ends.push({ t: +(performance.now() - rec.t0).toFixed(1), prop: e.propertyName, self: e.target === g });
  }, true);
  let armed = ${busy} > 0;
  const tick = (now) => {
    const g = document.querySelector('.sortable-ghost');
    const done = g ? g.hasAttribute('data-done') : null;
    rec.frames.push({ t: +(now - rec.t0).toFixed(1), on: !!g, o: g ? +parseFloat(getComputedStyle(g).opacity).toFixed(4) : null, done, lift: g ? g.hasAttribute('data-lift') : null });
    if (armed && done) { armed = false; requestAnimationFrame(() => { rec.busyAt = +(performance.now() - rec.t0).toFixed(1); const s = performance.now(); while (performance.now() - s < ${busy}) {} }); }
    if (now - rec.t0 < 4000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}`;

async function ghostRun(page, { short = 20, zero = false, busy = 0 }) {
  await page.evaluate(`(${GHOST_REC(busy)})()`);
  const h = await page.locator('[data-row="r0"] .sortable-handle').boundingBox();
  const r2 = await page.locator('[data-row="r2"]').boundingBox();
  const r0 = await page.locator('[data-row="r0"]').boundingBox();
  const x = h.x + h.width / 2, y = h.y + h.height / 2;
  const dy = zero ? 40 : r2.y - r0.y - short;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let k = 1; k <= 12; k++) { await page.mouse.move(x, y + (dy * k) / 12); await page.waitForTimeout(16); }
  if (zero) for (let k = 11; k >= 0; k--) { await page.mouse.move(x, y + (dy * k) / 12); await page.waitForTimeout(16); }
  await page.waitForTimeout(150);
  await page.mouse.up();
  await page.waitForTimeout(1500);
  const rec = await page.evaluate(() => window.__c8rec);
  const f = rec.frames;
  const iDone = f.findIndex((r) => r.done);
  const iGone = iDone < 0 ? -1 : f.findIndex((r, k) => k > iDone && !r.on);
  if (iDone < 0 || iGone < 0) return { error: "no landing read", frames: f.length };
  const fade = f.slice(iDone - 1, iGone).map((r) => ({ t: r.t - f[iDone - 1].t, p: 1 - r.o }));
  const iLand = f.findIndex((r, k) => k > 0 && f[k - 1].lift && !r.lift);
  const last = f[iGone - 1];
  return {
    zero, busy, shortPx: short,
    flightMs: iLand < 0 ? null : +(f[iDone].t - f[iLand].t).toFixed(1),
    removedAfterDoneMs: +(f[iGone].t - f[iDone - 1].t).toFixed(1),
    opacityBeforeRemoval: last.o,
    seenEndMs: fade.find((r) => r.p >= 0.999)?.t ?? null,
    busyAfterDoneMs: rec.busyAt == null ? null : +(rec.busyAt - f[iDone - 1].t).toFixed(1),
    fade: series(fade),
    endsAfterDone: rec.ends.filter((e) => e.t >= f[iDone - 1].t - 1).map((e) => ({ ...e, t: +(e.t - f[iDone - 1].t).toFixed(1) })),
  };
}

const VT_RUN = `() => new Promise((done) => {
  if (!document.getElementById('c8kf')) { const s = document.createElement('style'); s.id = 'c8kf'; s.textContent = '@keyframes c8vt { from { opacity: 0 } to { opacity: 1 } }'; document.head.appendChild(s); }
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;top:40px;left:40px;width:120px;height:40px;background:#888;z-index:9;opacity:0';
  document.body.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame((t0) => {
    const rows = [{ t: 0, p: 0 }];
    el.style.animation = 'c8vt var(--vt-duration, var(--spring-present-duration)) var(--vt-ease, var(--spring-present)) both';
    const tick = (now) => {
      rows.push({ t: +(now - t0).toFixed(2), p: +parseFloat(getComputedStyle(el).opacity).toFixed(4) });
      if (now - t0 < 700) requestAnimationFrame(tick); else { el.remove(); done({ rows }); }
    };
    requestAnimationFrame(tick);
  }));
})`;

const TURN_RUN = `() => new Promise((done) => {
  const b = document.querySelector('[data-r7="' + (window.__c8turnB ? 'a' : 'b') + '"]');
  window.__c8turnB = !window.__c8turnB;
  const tx = () => { const v = getComputedStyle(b).transform; if (v === 'none') return 0; const m = v.match(/matrix(3d)?\\(([^)]*)\\)/); const a = m[2].split(',').map(Number); return m[1] ? a[12] : a[4]; };
  const x0 = tx();
  requestAnimationFrame((t0) => {
    const rows = [{ t: 0, p: 0 }];
    window.__r7.turn();
    const tick = (now) => {
      rows.push({ t: +(now - t0).toFixed(2), p: x0 === 0 ? 1 : +(1 - tx() / x0).toFixed(4) });
      if (now - t0 < 1200) requestAnimationFrame(tick); else done({ rows, x0 });
    };
    requestAnimationFrame(tick);
  });
})`;

const res = { engine, trees, cells, started: new Date().toISOString(), out: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    res.out[tree] = {};
    for (const cell of cells) {
      const portrait = cell === "turncpu";
      const ctx = await browser.newContext({ viewport: portrait ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: 2 });
      try {
        await route(ctx, tree);
        const runs = [];
        for (let k = 0; k < 3; k++) {
          const page = await open(ctx, tree, cell.startsWith("ghost") ? "r7-sort" : cell === "turncpu" ? "r7-turn" : "fourier-dock");
          let cdp = null;
          try {
            if (cell.endsWith("cpu")) { cdp = await ctx.newCDPSession(page); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 }); }
            if (cell === "ghostcpu") runs.push(await ghostRun(page, {}));
            if (cell === "ghostlong") runs.push(await ghostRun(page, { busy: 80 }));
            if (cell === "ghostzero") runs.push(await ghostRun(page, { zero: true }));
            if (cell === "vtcpu") { const { rows } = await page.evaluate(`(${VT_RUN})()`); runs.push(series(rows)); }
            if (cell === "turncpu") { const { rows, x0 } = await page.evaluate(`(${TURN_RUN})()`); runs.push({ x0, ...series(rows) }); }
          } finally {
            if (cdp) { await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 }).catch(() => {}); await cdp.detach().catch(() => {}); }
            await page.close();
          }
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
for (const tree of trees) for (const cell of cells) for (const r of res.out[tree]?.[cell] ?? []) {
  if (r.error) { console.log(`${engine} ${tree} ${cell} ${r.error}`); continue; }
  const s = r.fade ?? r;
  const ghost = r.fade ? `flight ${r.flightMs} removed+${r.removedAfterDoneMs} showing ${r.opacityBeforeRemoval} seen-end ${r.seenEndMs} busy@${r.busyAfterDoneMs} ends ${JSON.stringify(r.endsAfterDone.map((e) => e.prop + (e.self ? "" : "(child)") + "@" + e.t))} | ` : "";
  console.log(`${engine} ${tree} ${cell} ${ghost}max/frame ${s.maxStep} at ${JSON.stringify(s.stepAt)} max/16.7 ${s.max16_7} half ${s.half} 0.9 ${s.ninety} end ${s.end} dts ${s.dts.join(" ")}`);
}
