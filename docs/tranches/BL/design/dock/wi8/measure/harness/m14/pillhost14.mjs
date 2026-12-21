// pillhost14.mjs <chromium|webkit> <label=wdist-dir> <out.json>: MEASURE-14 part H.3 (RU-406). m13/inv13.mjs's pill host
// cell (a pill dock whose host sets `--radius-dock: 1rem`, its corner against min(16 px, half its cross) on every frame of an
// open and a fold, 1440 and 390), read on a one-line face (run.css's rule at :737) and on a face of two lines, the root
// carrying `data-dock-lines` as the carrier marks such a face (the rule at :729). The plant `ru324-nomin2` takes min() out
// of both lines (m14/plant14.py). Chromium carries the flags (m14/gpu.cjs).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const [eng, labdist, outFile] = process.argv.slice(2);
const [label, dist] = labdist.split("=");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const FREEZE = ""; const PLATE2_INIT = "";

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const results = [];
const say = (s) => console.log(s);
const ctxFor = async (b, dist, o = {}) => {
    const c = await b.newContext({ viewport: o.w === 390 ? { width: 390, height: 844 } : { width: o.w ?? 1440, height: 900 }, ...(o.coarse ? { hasTouch: true, ...(eng === "chromium" ? { isMobile: true } : {}) } : {}), ...(o.reduce ? { reducedMotion: "reduce" } : {}), ...(o.dpr ? { deviceScaleFactor: o.dpr } : {}) });
    await c.route("http://w.test/**", (r) => { const p = new URL(r.request().url()).pathname.replace(/^\//, "") || "index.html"; const f = join(dist, p); return existsSync(f) ? r.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) }) : r.fulfill({ status: 404, body: "" }); });
    if (o.freeze) await c.addInitScript(FREEZE);
    if (o.plate2) await c.addInitScript(PLATE2_INIT);
    return c;
};
const open = async (c, q) => { const p = await c.newPage(); await p.goto(`http://w.test/?${q}`); await p.waitForFunction(() => !!window.__root?.querySelector(".glass-dock"), null, { timeout: 15000 }); await sleep(700); return p; };
const series = (p, fn, ms) => p.evaluate(([src, ms]) => new Promise((res) => { const f = new Function(`return (${src})()`); const rows = [], t0 = performance.now(); const tick = () => { rows.push({ t: +(performance.now() - t0).toFixed(1), ...f() }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); }), [fn.toString(), ms]);


async function cellPillHost(b, label, dist, lines) {
  // RU-324's pill host cell: a pill dock (the invitation page's default shape) whose host sets `--radius-dock: 1rem` on
  // `.glass-dock` from the page's first paint: its one-row corner reads min(--radius-dock, half its cross), 16 px, open
  // and folded, on every frame of an open and a fold; the one-row rule without min() (ru324-nomin) reads half its cross.
  for (const o of [{ w: 1440 }, { w: 390, coarse: true }]) {
    const c = await ctxFor(b, dist, o);
    try {
      await c.addInitScript(() => { const st = document.createElement("style"); st.textContent = ".glass-dock { --radius-dock: 1rem; }"; const put = () => { if (document.head && !st.isConnected) { document.head.appendChild(st); return true; } return false; }; if (!put()) { const mo = new MutationObserver(() => { if (put()) mo.disconnect(); }); mo.observe(document, { childList: true, subtree: true }); } });
      const p = await open(c, "n=6&mount=closed&compact=0&cur=1&toggle=run&shape=pill");
      if (lines) await p.evaluate(() => { const d = window.__root.querySelector(".glass-dock"); const hold = () => { if (!d.hasAttribute("data-dock-lines")) d.setAttribute("data-dock-lines", "2"); }; hold(); new MutationObserver(hold).observe(d, { attributes: true, attributeFilter: ["data-dock-lines"] }); });
      const R = () => { const d = window.__root.querySelector(".glass-dock"); const pl = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const r = pl.getBoundingClientRect(); const cross = Math.min(r.width, r.height); return { used: Math.min(parseFloat(getComputedStyle(pl).borderTopLeftRadius) || 0, cross / 2), want: Math.min(16, cross / 2), cross, open: d.classList.contains("expanded") }; };
      const s = await p.evaluate(() => { const r = window.__root.querySelector(".glass-dock").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      let worst = 0, at = "", n = 0;
      for (const act of ["open", "fold"]) {
        const rp = series(p, R, 900); await sleep(30);
        if (o.coarse) await p.touchscreen.tap(act === "open" ? s.x : 6, act === "open" ? s.y : 120); else if (act === "open") await p.mouse.move(s.x, s.y, { steps: 2 }); else await p.mouse.click(6, 120);
        for (const r of await rp) { n++; const off = Math.abs(r.used - r.want); if (off > worst) { worst = off; at = `${act} +${r.t} ms ${r.open ? "open" : "folded"} used ${r.used.toFixed(2)} want ${r.want.toFixed(2)} (cross ${r.cross.toFixed(1)})`; } }
        await sleep(500);
      }
      results.push({ cell: "pillhost", lines: lines ? 2 : 1, label, w: o.w, frames: n, worst: +worst.toFixed(2), at, ok: worst <= 0.5 });
      say(`pillhost ${label} ${lines ? "two-line face (data-dock-lines)" : "one-line face"} ${o.w}: a pill dock with --radius-dock: 1rem, over ${n} frames of an open and a fold its corner at most ${worst.toFixed(2)} px off min(16, half its cross)${at ? ` (${at})` : ""} -> ${worst <= 0.5 ? "pass" : "FAIL"}`);
    } finally { await c.close(); }
  }
}

const b = await pw[eng].launch({ headless: true, ...(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
try { await cellPillHost(b, label, dist, false); await cellPillHost(b, label, dist, true); } finally { await b.close(); writeFileSync(outFile, JSON.stringify(results, null, 1)); }
