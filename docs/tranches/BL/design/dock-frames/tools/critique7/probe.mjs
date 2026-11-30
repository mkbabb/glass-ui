// probe.mjs <engine> <out.json> [trees=c8-base,c8-cure]: the round-6 critic's cell `foreign`.
// A glass spring curve played on a clock that is not its own, as consumers and one glass rule
// write it. On each tree's slim page (fourier-dock, light), elements are added with the rules
// below, each set to its start, then switched to its end in one task; per animation frame, the
// computed value is read and turned into progress (0 at the start, 1 at the end).
//   press-control   transform: scale(.8) -> none, `var(--duration-control) var(--spring-press)`
//                   (fourier's icon swaps, EquationResult.vue:259, ConvergenceTimeline.vue:155)
//   press-exit      opacity 1 -> 0, `var(--spring-press-exit-duration) var(--spring-press)`
//                   (glass's sortable ghost, sortable-list/styles.css:226)
//   dock-slow       width 100px -> 300px, `var(--duration-slow) var(--spring-dock)`
//                   (fourier's AppDock.vue:846, the page seats' slot)
//   present-normal  left 0 -> 200px, `var(--duration-normal) var(--spring-present)`
//                   (atlas's VizPlate.css:65-66)
//   panel-fast      transform: translateY(-40px) -> none, `var(--duration-fast) var(--spring-panel)`
//                   (keyframes' SequenceTarget.css:192, as a transition)
//   present-fast    translate 0 12px -> 0 0, `var(--duration-fast) var(--spring-present)`
//                   (Home Assistant's arrive_view.ts:64-67 and Resident.ts:134 read 0.2 s)
//   press-own       transform: scale(.8) -> none, `var(--spring-press-duration) var(--spring-press)`
//                   (a spring curve on its own clock, for reference)
// Three runs per rule per tree. Per run: the progress in the first two frames, the largest change
// in one frame, the largest change within any 16.7 ms, the time to 0.9, and the frame intervals.
// One browser per run, a context per tree, each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, treeArg = "c8-base,c8-cure"] = process.argv.slice(2);
const trees = treeArg.split(",");
const require = createRequire(join(TREES, trees[0], "package.json"));
const pw = require("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

const RULES = {
  "press-control": { prop: "transform", from: "scale(0.8)", to: "none", t: "transform var(--duration-control) var(--spring-press)" },
  "press-exit": { prop: "opacity", from: "1", to: "0", t: "opacity var(--spring-press-exit-duration) var(--spring-press)" },
  "dock-slow": { prop: "width", from: "100px", to: "300px", t: "width var(--duration-slow) var(--spring-dock)" },
  "present-normal": { prop: "left", from: "0px", to: "200px", t: "left var(--duration-normal) var(--spring-present)" },
  "panel-fast": { prop: "transform", from: "translateY(-40px)", to: "none", t: "transform var(--duration-fast) var(--spring-panel)" },
  "present-fast": { prop: "translate", from: "0px 12px", to: "0px 0px", t: "translate var(--duration-fast) var(--spring-present)" },
  "press-own": { prop: "transform", from: "scale(0.8)", to: "none", t: "transform var(--spring-press-duration) var(--spring-press)" },
};

// In the page: one element per call, read every frame for 700 ms. Progress comes from the one
// number each value carries: the scale or the translation, the opacity, the width, the left.
const RUN = `(rule) => new Promise((done) => {
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;top:40px;left:0;width:100px;height:20px;background:#888;z-index:9';
  el.style.setProperty(rule.prop, rule.from);
  document.body.appendChild(el);
  const num = () => {
    const cs = getComputedStyle(el);
    if (rule.prop === 'transform') {
      const v = cs.transform;
      if (v === 'none') return rule.from.startsWith('scale') ? 1 : 0;
      const m = v.match(/matrix\\(([^)]*)\\)/); if (!m) return NaN;
      const a = m[1].split(',').map(Number);
      return rule.from.startsWith('scale') ? a[0] : a[5];
    }
    if (rule.prop === 'translate') { const p = cs.translate.split(' '); return parseFloat(p[1] ?? '0') || 0; }
    return parseFloat(cs[rule.prop]);
  };
  const a = (() => { el.style.transition = 'none'; void el.offsetWidth; return num(); })();
  el.style.setProperty(rule.prop, rule.to); const b = num(); el.style.setProperty(rule.prop, rule.from); void el.offsetWidth;
  requestAnimationFrame(() => requestAnimationFrame((t0) => {
    const rows = [{ t: 0, p: 0 }];
    el.style.transition = rule.t;
    el.style.setProperty(rule.prop, rule.to);
    const tick = (now) => {
      rows.push({ t: +(now - t0).toFixed(2), p: +((num() - a) / (b - a)).toFixed(4) });
      if (now - t0 < 700) requestAnimationFrame(tick); else { el.remove(); done({ rows }); }
    };
    requestAnimationFrame(tick);
  }));
})`;

function summarise(rows) {
  // rows[0] is the frame the transition was set in (progress 0); each later row is a frame.
  const s = rows;
  let maxStep = 0, maxWin = 0;
  for (let i = 1; i < s.length; i++) maxStep = Math.max(maxStep, s[i].p - s[i - 1].p);
  for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length && s[j].t - s[i].t <= 16.7 + 0.5; j++) maxWin = Math.max(maxWin, s[j].p - s[i].p);
  const tStart = s[0].t;
  const n90 = s.find((r) => r.p >= 0.9);
  const dts = s.slice(1, 12).map((r, k) => +(r.t - s[k].t).toFixed(1));
  return {
    first: s[1]?.p ?? null, second: s[2]?.p ?? null,
    maxStep: +maxStep.toFixed(3), max16_7: +maxWin.toFixed(3),
    to90ms: n90 ? +(n90.t - tStart).toFixed(1) : null,
    dts,
  };
}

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

const res = { engine, trees, started: new Date().toISOString(), cells: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
try {
  for (const tree of trees) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    try {
      await route(ctx, tree);
      const page = await ctx.newPage();
      try {
        await page.goto(`http://${tree}.test/slim/?c=fourier-dock&scheme=light`, { waitUntil: "load", timeout: 30000 });
        await page.waitForFunction(() => window.__animReady === true, null, { timeout: 20000 });
        await page.waitForTimeout(800);
        const clocks = await page.evaluate(() => {
          const p = document.createElement("i"); document.body.appendChild(p);
          const read = (v) => { p.style.transitionDuration = v; return getComputedStyle(p).transitionDuration; };
          const out = Object.fromEntries(["--duration-control", "--duration-fast", "--duration-normal", "--duration-slow", "--spring-press-duration", "--spring-press-exit-duration"].map((k) => [k, read(`var(${k})`)]));
          p.remove(); return out;
        });
        const cell = { clocks, rules: {} };
        for (const [name, rule] of Object.entries(RULES)) {
          const runs = [];
          for (let k = 0; k < 3; k++) {
            const { rows } = await page.evaluate(`(${RUN})(${JSON.stringify(rule)})`);
            runs.push(summarise(rows));
            await page.waitForTimeout(150);
          }
          cell.rules[name] = runs;
        }
        res.cells[tree] = cell;
      } finally { await page.close(); }
    } finally { await ctx.close(); }
  }
} finally {
  await browser.close();
}
res.ended = new Date().toISOString();
writeFileSync(outPath, JSON.stringify(res, null, 1));
for (const tree of trees) {
  const c = res.cells[tree]; if (!c) continue;
  console.log(`== ${engine} ${tree}`, JSON.stringify(c.clocks));
  for (const [name, runs] of Object.entries(c.rules)) {
    const f = (k) => runs.map((r) => r[k]).join(", ");
    console.log(`${name.padEnd(15)} first ${f("first")} | second ${f("second")} | max/frame ${f("maxStep")} | max/16.7ms ${f("max16_7")} | to 0.9 ${f("to90ms")} ms | dts ${runs[0].dts.join(" ")}`);
  }
}
