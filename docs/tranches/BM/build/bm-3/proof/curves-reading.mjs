// curves-reading.mjs: each row's cubic-bezier against its closed form over its clock, and
// against v11.3.0's linear() as each plays in real time (the old list over its 0.1 % clock,
// the new curve over the band settle; past its clock a curve holds at 1), and pass 2's fit
// on the cure's clock. Writes readings/curves.json. Read-only.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const gen = await import(pathToFileURL(`${L}/trees/t/scripts/regen-spring-tokens.mjs`).href);
const old = execFileSync("git", ["-C", "/Users/mkbabb/Programming/glass-ui", "show", "v11.3.0:src/styles/tokens/scheme-spring.css"], { encoding: "utf8" });
const pass2 = { press: [0.244, 0, 0.251, 0.672], present: [0.197, 0, 0.124, 0.808], dock: [0.232, 0, 0.18, 0.703], panel: [0.215, 0, 0.059, 1.288], bloom: [0.183, 0, 0.237, 1], world: [0.176, 0, 0.066, 1] };
const out = {};
for (const row of gen.PRESETS) {
  const stops = old.match(new RegExp(`--spring-${row.name}: linear\\(([^;]+)\\);`))[1].split(",").map((p, i) => { const [v, pc] = p.trim().split(/\s+/); return { u: pc ? parseFloat(pc) / 100 : i === 0 ? 0 : 1, y: parseFloat(v) }; });
  const oldClock = parseFloat(old.match(new RegExp(`--spring-${row.name}-settle: ([\\d.]+)s`))[1]);
  const lin = (u) => { if (u >= 1) return 1; for (let i = 1; i < stops.length; i++) if (u <= stops[i].u) { const a = stops[i - 1], b = stops[i]; return a.y + ((b.y - a.y) * (u - a.u)) / (b.u - a.u || 1); } return 1; };
  const c = gen.springCurve(row);
  const T = Math.max(oldClock, c.settleSeconds);
  let vsOld = 0, p2 = 0, p2cf = 0;
  for (let i = 0; i <= 2000; i++) {
    const t = (i / 2000) * T;
    vsOld = Math.max(vsOld, Math.abs(lin(t / oldClock) - gen.bezierAt(c.bezier, Math.min(1, t / c.settleSeconds))));
    p2cf = Math.max(p2cf, Math.abs(gen.springPosition(row, Math.min(t, c.settleSeconds)) - gen.bezierAt(pass2[row.name], Math.min(1, t / c.settleSeconds))));
  }
  out[row.name] = {
    curve: c.css, clockSeconds: c.settleSeconds, oldClockSeconds: oldClock,
    fromClosedFormPct: +(c.distanceFromClosedForm * 100).toFixed(2),
    overshootPct: +((c.peak - 1) * 100).toFixed(2), closedFormOvershootPct: +((c.closedFormPeak - 1) * 100).toFixed(2),
    fromV1130InRealTimePct: +(vsOld * 100).toFixed(2),
    arrivalSeconds: c.arrivalSeconds,
    pass2Fit: `cubic-bezier(${pass2[row.name].join(", ")})`, pass2FromClosedFormOnThisClockPct: +(p2cf * 100).toFixed(2),
  };
}
writeFileSync(`${L}/readings/curves.json`, JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(8), v.curve, `${v.oldClockSeconds}s→${v.clockSeconds}s`, `cf ${v.fromClosedFormPct}%`, `vs v11.3.0 ${v.fromV1130InRealTimePct}%`, `pass2 ${v.pass2FromClosedFormOnThisClockPct}%`);
