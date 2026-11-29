// probe.mjs <engine> <out.json> [trees=base,cure] [cells=spring,fold,reduced,tips,rail,geom,trace,aurora,shadow]
// The second challenge's witness. Each tree's slim page (tools/root/slim, built with the
// mounts in tools/second/mounts) is served from its slim-dist through page.route (no
// server). One browser per run, a context per cell, each closed in a finally.
//   spring   item 6: each spring easing on its own clock over a 157 px glide, sampled by
//            seeking the paused transition: the clock, the step into the end (px), the
//            largest change within 16.7 ms over the last quarter, the peak past the end.
//   fold     item 2: the active face's clip through a fold and an open (visible share
//            per frame). item 9: a theme press on the open dock, ms from the ground's flip
//            until the plate, a word seat and the theme glyph show their final colour.
//            item 10: the folded summary's content changed, and filled after empty: its
//            opacity in the first frame it shows, and the fade's length.
//   reduced  item 8: under reduced motion, each face's fade (ms, largest step per frame)
//            and the plate's width steps, open and fold.
//   tips     item 11(b): a Tooltip-wrapped popover trigger pressed: where its content
//            sits against the trigger. 11(d): seat to seat at 700/300 ms: whether the
//            second seat's tooltip opens, and when.
//   rail     the rail end: the current seat's disc against the plate's end and sides.
//   geom     item 15: eight folded docks' boxes (plate, persistent seat, summary).
//   trace    item 15 (Chromium): subtree invalidations from a dock rule over DOM inserts.
//   aurora   item 13: when the context is released against the canvas leaving the page,
//            and the root's opacity over its entrance.
//   shadow   LF-56: a dock in an open shadow root: a seat press, then an outside press.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const ALL = "spring,fold,reduced,tips,rail,geom,trace,aurora,shadow";
const [engine = "chromium", outPath, treeArg = "base,cure", cellArg = ALL] = process.argv.slice(2);
const trees = treeArg.split(","), cells = cellArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const r2 = (x) => (x == null || Number.isNaN(+x) ? null : +(+x).toFixed(2));

const INIT = `(() => {
  const eff = (el, stop) => { let o = 1; for (let n = el; n && n !== stop.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== 'contents') o *= +cs.opacity; } return +o.toFixed(3); };
  window.__eff = eff;
  window.__frames = (fn, ms) => new Promise((done) => { const rows = []; const t0 = performance.now(); const tick = (now) => { try { rows.push({ t: +(now - t0).toFixed(1), ...fn() }); } catch (e) { rows.push({ t: +(now - t0).toFixed(1), err: String(e) }); } if (now - t0 < ms) requestAnimationFrame(tick); else done(rows); }; requestAnimationFrame(tick); });
  // Aurora: every context release, and whether its canvas was still in the page.
  const au = (window.__au = { ev: [], canvas: null });
  const rec = (kind, canvas) => au.ev.push({ kind, t: +performance.now().toFixed(1), connected: canvas ? canvas.isConnected : null });
  const og = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...a) {
    const ctx = og.call(this, type, ...a);
    if (ctx && !ctx.__w) {
      ctx.__w = 1; const canvas = this; au.canvas = canvas; au.ev.push({ kind: 'ctx:' + type, t: +performance.now().toFixed(1) });
      if (String(type).startsWith('webgl')) { const ge = ctx.getExtension.bind(ctx); ctx.getExtension = (n) => { const e = ge(n); if (e && n === 'WEBGL_lose_context' && !e.__w) { e.__w = 1; const lc = e.loseContext.bind(e); e.loseContext = () => { rec('loseContext', canvas); return lc(); }; } return e; }; }
      if (type === 'webgpu' && ctx.unconfigure) { const u = ctx.unconfigure.bind(ctx); ctx.unconfigure = () => { rec('unconfigure', canvas); return u(); }; }
    }
    return ctx;
  };
  if (window.GPUDevice) { const d = GPUDevice.prototype.destroy; GPUDevice.prototype.destroy = function () { rec('device.destroy', au.canvas); return d.call(this); }; }
  document.addEventListener('webglcontextlost', (e) => rec('contextlost', e.target), true);
  new MutationObserver((list) => { for (const m of list) for (const n of m.removedNodes) if (n.nodeType === 1 && (n.tagName === 'CANVAS' || n.querySelector?.('canvas'))) rec('canvas-removed', null); }).observe(document, { childList: true, subtree: true });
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
async function guard(fn) { try { return await fn(); } catch (e) { return { error: String(e).slice(0, 300) }; } }

// ── item 6 ──
async function spring(page) {
  return page.evaluate(async () => {
    const out = {};
    for (const el of document.querySelectorAll(".r2-sp")) {
      const name = el.dataset.testid.replace("r2-sp-", "");
      el.classList.add("is-moved");
      await new Promise((r) => requestAnimationFrame(r));
      const anim = el.getAnimations()[0];
      if (!anim) { out[name] = { error: "no transition" }; continue; }
      anim.pause();
      const T = anim.effect.getComputedTiming().duration;
      const x = (t) => { anim.currentTime = t; return parseFloat(getComputedStyle(el).translate) || 0; };
      const N = 2000, xs = [];
      for (let k = 0; k <= N; k++) xs.push(x((k / N) * T));
      let tail16 = 0;
      const w = Math.max(1, Math.round((16.7 / T) * N));
      for (let k = Math.floor(0.75 * N); k + w <= N; k++) tail16 = Math.max(tail16, Math.abs(xs[k + w] - xs[k]));
      const atLast = x((48 / 49) * T);
      anim.cancel();
      out[name] = { clockMs: +T.toFixed(1), stepIntoEndPx: +(157 - atLast).toFixed(3), tailMax16msPx: +tail16.toFixed(3), peakPastEndPx: +(Math.max(...xs) - 157).toFixed(3) };
    }
    return out;
  });
}

// ── items 2, 9, 10 ──
const FOLD = "[data-testid=r2-fold]";
async function hoverOpen(page) {
  const b = await page.locator(FOLD).boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(900);
}
async function outsideFold(page) {
  await page.mouse.move(1430, 890);
  await page.mouse.click(1430, 890);
}
const CLIP_SAMPLER = () => {
  const d = document.querySelector("[data-testid=r2-fold]");
  const c = d.querySelector(".dock-crossfade > .dock-face.is-active > .dock-face-content");
  const clip = c ? getComputedStyle(c).clipPath : null;
  const m = clip && clip.match(/inset\(([^)]*)\)/);
  let right = 0;
  if (m) { const parts = m[1].trim().split(/\s+/); const r = parts[1] ?? parts[0]; right = r.endsWith("%") ? parseFloat(r) / 100 : parseFloat(r) / c.getBoundingClientRect().width; }
  const cs = getComputedStyle(d);
  return { m: d.hasAttribute("data-morphing") ? 1 : 0, mt: +(d.style.getPropertyValue("--dock-morph-t") || NaN), et: +(cs.getPropertyValue("--dock-expand-t") || NaN), clip, visible: +(1 - right).toFixed(3) };
};
async function fold(page) {
  const out = {};
  // item 2: the clip through an open and a fold.
  const openP = page.evaluate((src) => window.__frames(new Function(`return (${src})()`), 900), CLIP_SAMPLER.toString());
  await page.waitForTimeout(40);
  const b = await page.locator(FOLD).boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  const open = await openP;
  await page.waitForTimeout(300);
  const closeP = page.evaluate((src) => window.__frames(new Function(`return (${src})()`), 1200), CLIP_SAMPLER.toString());
  await page.waitForTimeout(40);
  await outsideFold(page);
  const close = await closeP;
  const vis = (rows) => rows.filter((r) => r.m).map((r) => r.visible);
  const rises = (a) => a.reduce((n, v, i) => n + (i && v > a[i - 1] + 0.005 ? 1 : 0), 0);
  const falls = (a) => a.reduce((n, v, i) => n + (i && v < a[i - 1] - 0.005 ? 1 : 0), 0);
  const vo = vis(open), vc = vis(close);
  out.clip = {
    open: { frames: vo.length, first: vo[0] ?? null, last: vo.at(-1) ?? null, falls: falls(vo), series: vo },
    fold: { frames: vc.length, first: vc[0] ?? null, last: vc.at(-1) ?? null, rises: rises(vc), series: vc },
    clipSeen: close.find((r) => r.m)?.clip ?? null,
  };
  await page.waitForTimeout(600);
  // item 9: a theme press on the open dock.
  await hoverOpen(page);
  const tb = await page.locator("[data-testid=r2-theme]").first().boundingBox();
  const flipP = page.evaluate(() => window.__frames(() => {
    const d = document.querySelector("[data-testid=r2-fold]");
    const plate = d.querySelector(".dock-plate") || d;
    const word = d.querySelector("[data-testid=r2-word] span");
    const glyph = d.querySelector("[data-testid=r2-theme] svg") || d.querySelector("[data-testid=r2-theme]");
    return { dark: document.documentElement.classList.contains("dark") ? 1 : 0, ground: getComputedStyle(document.body).backgroundColor, plate: getComputedStyle(plate).backgroundColor, word: getComputedStyle(word).color, glyph: getComputedStyle(glyph).color, glyphFill: getComputedStyle(glyph).fill, glyphStroke: getComputedStyle(glyph).stroke };
  }, 1400));
  await page.waitForTimeout(40);
  await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
  await page.mouse.down(); await page.mouse.up();
  const flip = await flipP;
  const i0 = flip.findIndex((r) => r.dark !== flip[0].dark);
  const settleMs = (k) => { const fin = flip.at(-1)[k]; let j = flip.length - 1; while (j > 0 && flip[j - 1][k] === fin) j--; return i0 >= 0 ? r2(flip[j].t - flip[i0].t) : null; };
  out.flip = { flipped: i0 >= 0, ground: settleMs("ground"), plate: settleMs("plate"), word: settleMs("word"), glyph: settleMs("glyph"), glyphFill: settleMs("glyphFill"), glyphStroke: settleMs("glyphStroke"), wordFrom: flip[0].word, wordTo: flip.at(-1).word, plateFrom: flip[0].plate, plateTo: flip.at(-1).plate };
  // back to light, folded
  await page.mouse.down(); await page.mouse.up();
  await page.waitForTimeout(800);
  await outsideFold(page);
  await page.waitForTimeout(1200);
  // item 10: the folded summary's content changes.
  const sumRows = async (act) => {
    const p = page.evaluate(() => window.__frames(() => { const d = document.querySelector("[data-testid=r2-fold]"); const s = d.querySelector("[data-testid=r2-sum]"); return { collapsed: d.classList.contains("collapsed") ? 1 : 0, text: s?.textContent ?? "", o: s ? window.__eff(s, d) : null }; }, 700));
    await page.waitForTimeout(40);
    await page.evaluate(act);
    return p;
  };
  const shape = (rows) => { const shown = rows.filter((r) => r.o != null && r.text); const first = shown[0]; const full = shown.find((r) => r.o >= 0.99); return { collapsed: rows[0]?.collapsed, firstShownOpacity: first ? first.o : null, fadeMs: first && full ? r2(full.t - first.t) : null, series: shown.slice(0, 14).map((r) => r.o) }; };
  out.summary = {};
  out.summary.swap = shape(await sumRows(() => window.__r2.setSummary("Page two")));
  await page.evaluate(() => window.__r2.setSummary(""));
  await page.waitForTimeout(400);
  out.summary.fill = shape(await sumRows(() => window.__r2.setSummary("Page three")));
  return out;
}

// ── item 8 ──
async function reduced(page) {
  const S = () => window.__frames(() => { const d = document.querySelector("[data-testid=r2-fold]"); const full = d.querySelector(".dock-layer--full"); const sum = d.querySelector(".dock-layer--summary"); const plate = d.querySelector(".dock-plate") || d; const p = plate.getBoundingClientRect(); return { full: full ? window.__eff(full, d) : null, sum: sum ? window.__eff(sum, d) : null, pw: +p.width.toFixed(2), px: +p.left.toFixed(2) }; }, 900);
  const read = (rows) => {
    const fade = (k) => { const v = rows.map((r) => r[k]); let a = -1, z = -1; for (let i = 1; i < v.length; i++) if (Math.abs(v[i] - v[i - 1]) > 0.005) { if (a < 0) a = i - 1; z = i; } let big = 0; for (let i = 1; i < v.length; i++) big = Math.max(big, Math.abs(v[i] - v[i - 1])); return { ms: a >= 0 ? r2(rows[z].t - rows[a].t) : 0, maxStep: r2(big), from: v[0], to: v.at(-1) }; };
    const widthSteps = rows.map((r, i) => (i ? r2(r.pw - rows[i - 1].pw) : 0)).filter((d) => Math.abs(d) > 0.05);
    return { full: fade("full"), sum: fade("sum"), widthSteps };
  };
  const b = await page.locator(FOLD).boundingBox();
  const oP = page.evaluate(S); await page.waitForTimeout(40);
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  const open = await oP;
  await page.waitForTimeout(300);
  const cP = page.evaluate(S); await page.waitForTimeout(40);
  await outsideFold(page);
  const close = await cP;
  return { open: read(open), fold: read(close) };
}

// ── item 11 ──
async function tips(page) {
  const out = {};
  const ab = await page.locator("[data-testid=r2-about]").boundingBox();
  await page.mouse.click(ab.x + ab.width / 2, ab.y + ab.height / 2);
  await page.waitForTimeout(700);
  out.popover = await page.evaluate(() => {
    const t = document.querySelector("[data-testid=r2-about]").getBoundingClientRect();
    const c = document.querySelector("[data-testid=r2-pop]");
    if (!c) return { open: false };
    const r = c.getBoundingClientRect();
    const wrap = c.closest("[data-reka-popper-content-wrapper]");
    const inView = r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight;
    return { open: c.getAttribute("data-state"), rect: [r.left, r.top, r.width, r.height].map((v) => +v.toFixed(1)), trigger: [t.left, t.top, t.width, t.height].map((v) => +v.toFixed(1)), wrapperTransform: wrap ? getComputedStyle(wrap).transform : null, inView, below: +(r.top - t.bottom).toFixed(1), endAlign: +(r.right - t.right).toFixed(1) };
  });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  await page.mouse.move(5, 890);
  await page.waitForTimeout(800);
  // (d) seat to seat
  const box = async (n) => page.locator(`[data-testid=r2-seat-${n}]`).boundingBox();
  const one = await box("One"), two = await box("Two");
  const tipState = () => page.evaluate(() => Object.fromEntries(["One", "Two", "Three", "Four"].map((n) => { const c = document.querySelector(`[data-testid=r2-tip-${n}]`); return [n, c ? `${c.getAttribute("data-state")}:${(+getComputedStyle(c).opacity).toFixed(2)}` : null]; })));
  await page.mouse.move(one.x + one.width / 2, one.y + one.height / 2, { steps: 4 });
  await page.waitForTimeout(1000);
  const onOne = await tipState();
  const rowsP = page.evaluate(() => window.__frames(() => Object.fromEntries(["One", "Two"].map((n) => { const c = document.querySelector(`[data-testid=r2-tip-${n}]`); return [n, c ? c.getAttribute("data-state") : null]; })), 1200));
  await page.waitForTimeout(20);
  await page.mouse.move(two.x + two.width / 2, two.y + two.height / 2, { steps: 6 });
  const rows = await rowsP;
  const twoOpen = rows.find((r) => r.Two && r.Two !== "closed");
  const oneClosed = rows.find((r) => !r.One || r.One === "closed");
  out.grace = { afterHoldOnOne: onOne, twoOpensAtMs: twoOpen ? twoOpen.t : null, twoState: rows.at(-1).Two, oneClosesAtMs: oneClosed ? oneClosed.t : null, atEnd: await tipState() };
  return out;
}

// ── rail end ──
async function rail(page) {
  await page.waitForTimeout(700);
  return page.evaluate(() => {
    const out = {};
    for (const id of ["r2-rail-pill", "r2-rail-rounded", "r2-rail-own", "r2-row"]) {
      const d = document.querySelector(`[data-testid=${id}]`);
      const plate = d.querySelector(".dock-plate") || d;
      const p = plate.getBoundingClientRect();
      const mark = d.querySelector(".dock-run-mark");
      const cur = d.querySelector("[aria-current]");
      if (!mark) { out[id] = { error: "no mark", expanded: d.classList.contains("expanded") }; continue; }
      const m = mark.getBoundingClientRect(), c = cur.getBoundingClientRect();
      const vertical = d.classList.contains("vertical");
      const r = { plate: [p.width, p.height].map((v) => +v.toFixed(2)), radius: getComputedStyle(plate).borderTopLeftRadius, disc: [m.width, m.height].map((v) => +v.toFixed(2)), discRadius: getComputedStyle(mark).borderTopLeftRadius, seat: [c.left - p.left, c.top - p.top, c.width, c.height].map((v) => +v.toFixed(2)) };
      if (vertical) { r.insetEnd = +(m.top - p.top).toFixed(2); r.insetSide = +(m.left - p.left).toFixed(2); r.insetOtherSide = +(p.right - m.right).toFixed(2); }
      else { r.insetEnd = +(m.left - p.left).toFixed(2); r.insetSide = +(m.top - p.top).toFixed(2); r.insetOtherSide = +(p.bottom - m.bottom).toFixed(2); }
      r.endMinusSide = +(r.insetEnd - r.insetSide).toFixed(2);
      r.padding = getComputedStyle(d).padding;
      out[id] = r;
    }
    return out;
  });
}

// ── item 15 ──
async function geom(page) {
  await page.waitForTimeout(400);
  return page.evaluate(() => {
    const out = {};
    for (const d of document.querySelectorAll("[data-testid^=r2-geom-]")) {
      const o = d.getBoundingClientRect();
      const rel = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [b.left - o.left, b.top - o.top, b.width, b.height].map((v) => +v.toFixed(2)); };
      out[d.dataset.testid.replace("r2-geom-", "")] = { collapsed: d.classList.contains("collapsed"), summaryAttr: d.getAttribute("data-summary"), dock: [o.width, o.height].map((v) => +v.toFixed(2)), plate: rel(d.querySelector(".dock-plate")), pers: rel(d.querySelector("[data-testid=r2-pers]")), summary: rel(d.querySelector(".dock-layer--summary")), persRegion: rel(d.querySelector(".dock-persistent")) };
    }
    return out;
  });
}
async function trace(page) {
  // Twice: on the page as it is, and with a root-level :has() rule of the kind a site
  // carries (daraksha's `:root:not(…):has(.controls-seat[data-catch]) .site-dock`),
  // which marks the root as a :has() subject, so an insertion anywhere reaches it.
  const plain = await traceOnce(page);
  await page.addStyleTag({ content: ":root:has(.r2-flag[data-on]) .glass-dock { outline: 1px solid red; }" });
  await page.waitForTimeout(200);
  const rooted = await traceOnce(page);
  return { plain, rooted };
}
async function traceOnce(page) {
  const cdp = await page.context().newCDPSession(page);
  const events = [];
  cdp.on("Tracing.dataCollected", (e) => events.push(...e.value));
  const done = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
  await cdp.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline.invalidationTracking", transferMode: "ReportEvents" });
  await page.evaluate(async () => {
    for (let i = 0; i < 12; i++) {
      const n = document.createElement("div"); n.textContent = "x"; document.body.append(n);
      void getComputedStyle(document.body).color; void document.body.offsetHeight;
      await new Promise((r) => requestAnimationFrame(r));
      n.remove(); void document.body.offsetHeight;
      await new Promise((r) => requestAnimationFrame(r));
    }
  });
  await cdp.send("Tracing.end");
  await done;
  await cdp.detach();
  const inv = events.filter((e) => /InvalidationTracking/.test(e.name));
  const subtree = inv.filter((e) => /subtree/i.test(e.args?.data?.reason ?? ""));
  const sels = (e) => (e.args?.data?.selectors ?? []).map((s) => s.selector ?? String(s));
  const dockSubtree = subtree.filter((e) => sels(e).some((s) => /dock/.test(s)));
  const uniq = [...new Set(dockSubtree.flatMap(sels))];
  const reasons = {}; for (const e of inv) { const k = `${e.name}|${e.args?.data?.reason ?? ""}`; reasons[k] = (reasons[k] ?? 0) + 1; }
  // Which nodes each insertion restyles because of a :has() rule, and how many elements
  // every style recalculation touched.
  const hasNodes = {}; for (const e of inv.filter((e) => /:has/.test(e.args?.data?.reason ?? ""))) { const d = e.args.data; const k = `${d.nodeName ?? "?"}`; hasNodes[k] = (hasNodes[k] ?? 0) + 1; }
  const recalcs = events.filter((e) => e.name === "UpdateLayoutTree" && e.ph === "E" || (e.name === "UpdateLayoutTree" && e.args?.elementCount != null));
  const counts = events.filter((e) => e.name === "UpdateLayoutTree").map((e) => e.args?.elementCount ?? e.args?.endData?.elementCount).filter((n) => n != null);
  const elements = await page.evaluate(() => document.querySelectorAll("*").length);
  return { elements, invalidationEvents: inv.length, subtree: subtree.length, dockSubtree: dockSubtree.length, dockSelectors: uniq.slice(0, 12), reasons, hasNodes, recalcElementCounts: counts.slice(0, 24), recalcElementSum: counts.reduce((a, b) => a + b, 0) };
}

// ── item 13 ──
async function aurora(page) {
  await page.waitForTimeout(1500);
  const before = await page.evaluate(() => ({ ev: window.__au.ev.slice(), canvas: !!document.querySelector(".r2-aurora canvas, [data-testid=r2-aurora] canvas") }));
  const t0 = await page.evaluate(() => { window.__au.ev.length = 0; const t = performance.now(); window.__r2.hide(); return t; });
  await page.waitForTimeout(1200);
  const leave = await page.evaluate(() => window.__au.ev.slice());
  const rel = (e) => ({ ...e, t: +(e.t - t0).toFixed(1) });
  const enterP = page.evaluate(() => { window.__r2.show(); return window.__frames(() => { const r = document.querySelector(".aurora-root"); return { o: r ? +(+getComputedStyle(r).opacity).toFixed(3) : null }; }, 700); });
  const enter = await enterP;
  const seen = enter.filter((r) => r.o != null);
  const full = seen.find((r) => r.o >= 0.99);
  return { contexts: before.ev.filter((e) => e.kind.startsWith("ctx:")).map((e) => e.kind), leave: leave.map(rel), entrance: { firstOpacity: seen[0]?.o ?? null, msToFull: full && seen[0] ? r2(full.t - seen[0].t) : null, series: seen.slice(0, 12).map((r) => r.o) } };
}

// ── LF-56 ──
async function shadow(page) {
  const q = (sel) => page.evaluate((s) => { const h = document.querySelector("[data-testid=r2-host]"); const el = h.shadowRoot.querySelector(s); if (!el) return null; const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, sel);
  const state = () => page.evaluate(() => { const h = document.querySelector("[data-testid=r2-host]"); const d = h.shadowRoot.querySelector("[data-testid=r2-shadow-dock]"); const menu = document.querySelector("[data-testid=r2-menu]"); return { expanded: d.classList.contains("expanded"), collapsed: d.classList.contains("collapsed"), menu: menu ? menu.getAttribute("data-state") : null }; });
  const start = await state();
  const seat = await q("[data-testid=r2-menu-seat]");
  await page.mouse.move(seat.x, seat.y, { steps: 3 });
  await page.waitForTimeout(150);
  await page.mouse.down(); await page.mouse.up();
  await page.waitForTimeout(700);
  const afterSeat = await state();
  await page.mouse.move(1400, 860, { steps: 3 });
  await page.mouse.down(); await page.mouse.up();
  await page.waitForTimeout(1000);
  const afterOutside = await state();
  return { start, afterSeat, afterOutside };
}

const CELLS = { spring: ["r2-spring", spring], fold: ["r2-fold", fold], reduced: ["r2-fold", reduced], tips: ["r2-tips", tips], rail: ["r2-rail", rail], geom: ["r2-geom", geom], trace: ["r2-geom", trace], aurora: ["r2-aurora", aurora], shadow: ["r2-shadow", shadow] };
const res = { engine, trees, cells: {} };
const browser = await pw[engine].launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    res.cells[tree] = {};
    for (const c of cells) {
      if (c === "trace" && engine !== "chromium") continue;
      const [pageName, fn] = CELLS[c];
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: c === "reduced" ? "reduce" : "no-preference" });
      try {
        await ctx.addInitScript(INIT);
        await route(ctx, tree);
        const page = await ctx.newPage();
        try {
          res.cells[tree][c] = await guard(async () => { await load(page, tree, pageName); return fn(page); });
        } finally { await page.close(); }
      } finally { await ctx.close(); }
      console.error(engine, tree, c, "done");
    }
  }
} finally { await browser.close(); writeFileSync(outPath, JSON.stringify(res, null, 1)); }
