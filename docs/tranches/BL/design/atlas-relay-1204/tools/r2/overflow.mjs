// overflow.mjs <tree> <out.json>: a horizontal dock built from <tree>'s run.css bytes, its run's seats
// fitting (`data-run-fits`, overflow visible), the dock held 0 to 10 px narrower than the run asks.
// Reads how far the last seat runs past the layers' end, and the room to a trailing region.
// One browser, closed in finally.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium } = require("playwright");
const [tree, out] = process.argv.slice(2);
const RUN = readFileSync(`${tree}/src/components/dock/styles/run.css`, "utf8");
const LAYOUT = `body{margin:0}.stage{padding:40px}
.glass-dock{display:inline-flex;box-sizing:border-box;padding:6px 8px;--dock-layer-gap:4px;--dock-ring-reserve:4px;--dock-control-size:40px;--dock-padding-inline:8px;--dock-padding-block:6px}
.dock-controls{display:flex;align-items:center;flex:1 1 auto;min-inline-size:0}.dock-persistent{display:flex;gap:4px}
.dock-layers{display:grid}.dock-run{display:flex;position:relative}button{inline-size:40px;block-size:40px;padding:0;border:0;margin:0}`;
const seats = Array.from({ length: 4 }, (_, i) => `<button data-c="seat-${i + 1}"></button>`).join("");
const dock = (w) => `<div class="stage"><div class="glass-dock expanded" data-run-fits style="inline-size:${w}px"><div class="dock-controls">` +
  `<div class="dock-persistent dock-persistent-start"><button data-c="enlarge"></button></div><div class="dock-layers">` +
  `<div class="dock-layer dock-layer--full dock-run is-active">${seats}</div></div>` +
  `<div class="dock-persistent dock-persistent-end"><button data-c="theme"></button></div></div></div></div>`;
const rows = [];
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 300 } });
  await page.setContent(`<style>${RUN}</style><style>${LAYOUT}</style>${dock(10000)}`);
  const natural = await page.evaluate(() => { const d = document.querySelector(".glass-dock"); d.style.inlineSize = "max-content"; return d.getBoundingClientRect().width; });
  for (const short of [0, 2, 4, 6, 8, 10]) {
    const r = await page.evaluate((w) => {
      const d = document.querySelector(".glass-dock"); d.style.inlineSize = `${w}px`;
      const run = d.querySelector(".dock-run"); const layers = d.querySelector(".dock-layers");
      const last = [...run.children].at(-1).getBoundingClientRect(); const l = layers.getBoundingClientRect();
      const theme = d.querySelector('[data-c="theme"]').getBoundingClientRect();
      const span = [...run.children].reduce((m, s) => Math.max(m, s.offsetLeft + s.offsetWidth), 0) - run.children[0].offsetLeft;
      return { width: w, overflow: getComputedStyle(run).overflowX, client: run.clientWidth, span, fits: span <= run.clientWidth,
        pastLayersEnd: +(last.right - l.right).toFixed(2), lastToTheme: +(theme.left - last.right).toFixed(2), endRoom: parseFloat(getComputedStyle(layers).marginRight) };
    }, natural - short);
    rows.push({ short, ...r });
  }
} finally {
  await browser?.close();
  writeFileSync(out, JSON.stringify(rows, null, 1));
}
console.log(JSON.stringify(rows));
