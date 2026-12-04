// probe-glass.mjs (round 14) <engine> <out.json>: does `filter: opacity(a)` on a glass element (backdrop-filter,
// a translucent fill, a border and a shadow, over a striped page) paint as `opacity: a` does? Four boxes, each at
// a = 0.5 by: opacity (inline), filter opacity() (inline), a paused Web Animation of opacity, a paused Web
// Animation of filter. Each box's pixels (page.screenshot of its clip, decoded) against the opacity box's: the
// largest and the mean channel difference; and against the bare page, so a box that drew nothing reads as such.
// One browser per run, one context, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const { PNG } = req("pngjs");
const [engine = "chromium", out] = process.argv.slice(2);
const HTML = `<!doctype html><style>
body { margin: 0; background: repeating-linear-gradient(90deg, rgb(30 60 160) 0 6px, rgb(250 240 220) 6px 14px); }
.g { position: absolute; top: 40px; width: 160px; height: 80px; border-radius: 40px; background: rgb(255 255 255 / 0.35);
     backdrop-filter: blur(12px) saturate(1.8); -webkit-backdrop-filter: blur(12px) saturate(1.8);
     border: 1px solid rgb(255 255 255 / 0.6); box-shadow: 0 8px 24px rgb(0 0 0 / 0.3); }
</style><body>
<div class="g" id="op" style="left: 20px; opacity: 0.5"></div>
<div class="g" id="fi" style="left: 220px; filter: opacity(0.5)"></div>
<div class="g" id="wo" style="left: 420px"></div>
<div class="g" id="wf" style="left: 620px"></div>
<div id="none" style="position:absolute; left: 820px; top: 40px; width: 160px; height: 80px"></div>
<div style="position: absolute; left: 0; top: 200px; width: 400px; height: 160px; opacity: 0.5"><div class="g" style="left: 20px"></div></div>
<div style="position: absolute; left: 400px; top: 200px; width: 400px; height: 160px; filter: opacity(0.5)"><div class="g" style="left: 20px"></div></div>
</body>`;
const browser = await pw[engine].launch({ headless: true });
const res = { engine, version: browser.version(), boxes: {} };
try {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 400 }, deviceScaleFactor: 1 });
  try {
    const page = await ctx.newPage();
    await page.setContent(HTML);
    await page.evaluate(() => {
      const a = document.getElementById("wo").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1000 }); a.pause(); a.currentTime = 500;
      const b = document.getElementById("wf").animate([{ filter: "opacity(0)" }, { filter: "opacity(1)" }], { duration: 1000 }); b.pause(); b.currentTime = 500;
    });
    await page.waitForTimeout(400);
    const grab = async (x, y = 0) => PNG.sync.read(await page.screenshot({ clip: { x: x - 16, y: y + 24, width: 192, height: 120 } }));
    const shots = { op: await grab(20), fi: await grab(220), wo: await grab(420), wf: await grab(620), none: await grab(820) };
    const cmp = (a, b) => { let max = 0, sum = 0; for (let i = 0; i < a.data.length; i++) { if (i % 4 === 3) continue; const d = Math.abs(a.data[i] - b.data[i]); max = Math.max(max, d); sum += d; } return { max, mean: +(sum / (a.data.length * 0.75)).toFixed(2) }; };
    for (const k of ["fi", "wo", "wf", "none"]) res.boxes[k] = { vsOpacity: cmp(shots[k], shots.op) };
    res.boxes.op = { vsPage: cmp(shots.op, shots.none) };
    const po = await grab(20, 200), pf = await grab(420, 200);
    res.boxes.pf = { vsParentOpacity: cmp(pf, po) };
    res.boxes.po = { vsOwnOpacity: cmp(po, shots.op) };
  } finally { await ctx.close(); }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(res, null, 1));
console.log(engine, res.version, JSON.stringify(res.boxes));
