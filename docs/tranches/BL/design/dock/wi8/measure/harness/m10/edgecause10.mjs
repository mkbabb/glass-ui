// edgecause10.mjs <port> <tag> [--engine chromium|webkit]: MEASURE-10 part H7 (RU-148, WebKit's edge jump), its cause
// read, nothing cured. The build's ?c=dock at 1440 by 900 fine, light, one browser, one context, closed in finally.
// From the document's start (an init script), every animation frame for 2.5 s: the harness dock's root box (x and w,
// dock-h-closed), the viewport's client width (a scrollbar), document.fonts.status, and whether the root's size or only
// its place changed since the frame before (a ResizeObserver reports the first and not the second). Then the pointer
// rests on the dock and, for its first ten frames, the root and the plate are read: a plate whose left edge leaves the
// root's in the first frame was carried from a rest box the carrier stored before the root's last move.
// Log: logs/m10-edgecause-<tag>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SEL = "[data-testid=dock-h-closed]";
const init = `(() => {
  const t0 = performance.now(); const log = (window.__edge = []); let last = null; let ro = 0;
  const tick = () => {
    const d = document.querySelector(${JSON.stringify(SEL)});
    if (d) {
      if (!d.__ro) { d.__ro = new ResizeObserver(() => { ro++; }); d.__ro.observe(d); }
      const r = d.getBoundingClientRect();
      const row = { t: +(performance.now() - t0).toFixed(1), x: +r.x.toFixed(2), w: +r.width.toFixed(2), cw: document.documentElement.clientWidth, fonts: document.fonts.status, ro };
      if (!last || last.x !== row.x || last.w !== row.w || last.cw !== row.cw || last.fonts !== row.fonts || last.ro !== row.ro) log.push(row);
      last = row;
    }
    if (performance.now() - t0 < 2500) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})()`;
const out = { engine, tag, port };
const browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
    try {
        const p = await ctx.newPage();
        await p.addInitScript(init);
        await p.goto(`http://127.0.0.1:${port}/?c=dock`, { waitUntil: "load" });
        await p.waitForSelector(SEL);
        await sleep(2700);
        out.load = await p.evaluate(() => window.__edge);
        const box = await p.locator(SEL).boundingBox();
        await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        out.open = await p.evaluate(
            (sel) =>
                new Promise((res) => {
                    const rows = [];
                    const d = document.querySelector(sel), pl = d.querySelector(".dock-plate");
                    const tick = () => {
                        const r = d.getBoundingClientRect(), q = pl.getBoundingClientRect();
                        rows.push({ morph: d.hasAttribute("data-morphing"), root: [+r.x.toFixed(2), +r.width.toFixed(2)], plate: [+q.x.toFixed(2), +q.width.toFixed(2)], inset: pl.style.inset || "" });
                        if (rows.filter((x) => x.morph).length >= 10 || rows.length > 120) res(rows.filter((x, i) => x.morph || (rows[i + 1] && rows[i + 1].morph)));
                        else requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                }),
            SEL,
        );
        await p.close();
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
}
const L = out.load || [];
console.log(`edgecause ${engine}: root place per change from the document's start:`);
for (const r of L) console.log(`  t ${r.t} ms  x ${r.x}  w ${r.w}  clientWidth ${r.cw}  fonts ${r.fonts}  resize callbacks ${r.ro}`);
const f = (out.open || []).find((r) => r.morph);
if (f) console.log(`  open's first frame: root x ${f.root[0]} w ${f.root[1]}, plate x ${f.plate[0]} w ${f.plate[1]} (inset ${f.inset}), plate left off the root's by ${(f.plate[0] - f.root[0]).toFixed(2)} px`);
writeFileSync(new URL(`../../logs/m10-edgecause-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
