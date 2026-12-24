// rest15.mjs <chromium|webkit> [--w 390]: MEASURE-15 part S. 11.4.1's row 3 on the carrier's run: the `scroll` scene at rest
// (its current seat, no current seat, its end), then a seat widens; per frame after the paint, the offset, the resting seat's
// painted centre off the port's, and the seat's translate.
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";
const eng = process.argv[2]; const W = Number((process.argv.indexOf("--w") > 0 && process.argv[process.argv.indexOf("--w") + 1]) || 390);
const b = await (eng === "webkit" ? webkit.launch({ executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` }) : chromium.launch());
try {
  for (const [name, q, act] of [["current", "&current=10", 2], ["interior", "", 2], ["end", "", 2], ["end-last", "", 19]]) {
    const c = await b.newContext({ viewport: { width: W, height: 844 } }); const p = await c.newPage(); p.on('console', (m) => m.text().startsWith('DBG') && console.log(m.text()));
    await p.goto(`${process.env.BASE}/tests-visual/release-10-1-2/harness.html?scene=scroll&n=20${q}`);
    await p.waitForFunction(() => window.__ready); await p.waitForTimeout(1200);
    if (name !== "current") { await p.evaluate((e) => { const r = document.querySelector(".dock-run"); r.scrollTo({ left: e ? r.scrollWidth : 300, behavior: "instant" }); }, name.startsWith("end")); await p.waitForTimeout(500); }
    const rows = await p.evaluate((g) => new Promise((res) => {
      const r = document.querySelector(".dock-run"), seats = [...r.querySelectorAll('[data-witness^="seat-"]')];
      const edge = (s) => +s.getBoundingClientRect().left.toFixed(2); const off = (s) => { const a = s.getBoundingClientRect(), b = r.getBoundingClientRect(); return (a.left + a.right) / 2 - (b.left + b.right) / 2; };
      const i = seats.map((s) => Math.abs(off(s))).reduce((m, v, k, a) => (v < a[m] ? k : m), 0);
      const row = () => [i, +r.scrollLeft.toFixed(2), r.scrollWidth - r.clientWidth, +off(seats[i]).toFixed(2), +off(seats.at(-1)).toFixed(2), edge(seats[i]), edge(seats.at(-1)), seats[i].style.translate, r.closest(".glass-dock").hasAttribute("data-morphing")];
      const out = [row()]; window.__grow(g);
      const t = () => requestAnimationFrame(() => { const m = new MessageChannel(); m.port1.onmessage = () => { out.push(row()); out.length < 70 ? t() : res(out); }; m.port2.postMessage(0); }); t();
    }), act);
    console.log(`== ${eng} ${W} ${name} seat widened ${act}`); for (const [k, x] of rows.entries()) if (k < 8 || k % 8 === 0 || k === 69) console.log(k, JSON.stringify(x));
    await c.close();
  }
} finally { await b.close(); }
