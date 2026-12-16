// strip.mjs: the strip. For each row, in real time: its closed form (grey), v11.3.0's
// `linear()` over its 0.1 % clock (dashed), and the cure's cubic-bezier over the band settle
// (solid), each held at 1 past its clock. Writes proof/strip.svg. Read-only.
import { execFileSync } from "node:child_process";
import { writeFileSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const gen = await import(pathToFileURL(`${L}/trees/t/scripts/regen-spring-tokens.mjs`).href);
const reading = JSON.parse(readFileSync(`${L}/readings/curves.json`, "utf8"));
const old = execFileSync("git", ["-C", "/Users/mkbabb/Programming/glass-ui", "show", "v11.3.0:src/styles/tokens/scheme-spring.css"], { encoding: "utf8" });
const W = 300, H = 170, PAD = 28, COLS = 3;
const panels = gen.PRESETS.map((row, k) => {
  const stops = old.match(new RegExp(`--spring-${row.name}: linear\\(([^;]+)\\);`))[1].split(",").map((p, i) => { const [v, pc] = p.trim().split(/\s+/); return { u: pc ? parseFloat(pc) / 100 : i === 0 ? 0 : 1, y: parseFloat(v) }; });
  const oldClock = parseFloat(old.match(new RegExp(`--spring-${row.name}-settle: ([\\d.]+)s`))[1]);
  const lin = (u) => { if (u >= 1) return 1; for (let i = 1; i < stops.length; i++) if (u <= stops[i].u) { const a = stops[i - 1], b = stops[i]; return a.y + ((b.y - a.y) * (u - a.u)) / (b.u - a.u || 1); } return 1; };
  const c = gen.springCurve(row);
  const T = Math.max(oldClock, c.settleSeconds) * 1.05;
  const x0 = (k % COLS) * W, y0 = Math.floor(k / COLS) * H;
  const X = (t) => x0 + PAD + (t / T) * (W - 2 * PAD), Y = (v) => y0 + H - PAD - (v / 1.1) * (H - 2 * PAD);
  const path = (f) => Array.from({ length: 241 }, (_, i) => { const t = (i / 240) * T; return `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(f(t)).toFixed(1)}`; }).join("");
  const r = reading[row.name];
  return `<g>
<rect x="${x0 + PAD}" y="${Y(1.1)}" width="${W - 2 * PAD}" height="${Y(0) - Y(1.1)}" fill="none" stroke="#ccc"/>
<line x1="${X(0)}" x2="${X(T)}" y1="${Y(1)}" y2="${Y(1)}" stroke="#ddd"/>
<path d="${path((t) => gen.springPosition(row, t))}" fill="none" stroke="#999" stroke-width="3" opacity="0.6"/>
<path d="${path((t) => lin(t / oldClock))}" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="${path((t) => gen.bezierAt(c.bezier, Math.min(1, t / c.settleSeconds)))}" fill="none" stroke="#1f6feb" stroke-width="1.5"/>
<text x="${x0 + PAD}" y="${y0 + 16}" font-size="11" font-family="system-ui">${row.name}: ${c.css}</text>
<text x="${x0 + PAD}" y="${y0 + H - 8}" font-size="10" font-family="system-ui" fill="#555">${oldClock}s → ${c.settleSeconds}s · ${r.fromClosedFormPct}% from closed form · ${r.fromV1130InRealTimePct}% from v11.3.0</text>
</g>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * COLS}" height="${H * 2 + 24}" viewBox="0 0 ${W * COLS} ${H * 2 + 24}">
<rect width="100%" height="100%" fill="#fff"/>
${panels.join("\n")}
<text x="${PAD}" y="${H * 2 + 16}" font-size="10" font-family="system-ui" fill="#555">grey: the row's closed form · dashed red: v11.3.0's linear() on its 0.1 % clock · blue: the cure's cubic-bezier on the band settle · x: real time</text>
</svg>`;
writeFileSync(`${L}/proof/strip.svg`, svg);
console.log("proof/strip.svg", svg.length, "B");
