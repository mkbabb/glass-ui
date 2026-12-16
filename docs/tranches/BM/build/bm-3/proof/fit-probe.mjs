// fit-probe.mjs <tree>: each SPRING_PRESETS row's closest single cubic-bezier against its closed
// form over the row's own horizon (`--spring-<name>-settle`), leaving rest at no speed, capped at 1
// unless the row's peak is visible (LAW 0). Prints the fit, its distance from the closed form, and
// pass 2's fit's distance from the same closed form on today's horizon. Read-only.
import { pathToFileURL } from "node:url";
const tree = process.argv[2];
const { SPRING_PRESETS } = await import(pathToFileURL(`${tree}/src/composables/motion/spring/springPresets.ts`).href);
const { springSettleDurationSeconds } = await import(pathToFileURL(`${tree}/src/composables/motion/spring/springProjection.ts`).href);
const x = (t, r, z) => { const w = (2 * Math.PI) / r; if (z < 1) { const wd = w * Math.sqrt(1 - z * z), e = Math.exp(-z * w * t); return 1 - e * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t)); } return 1 - Math.exp(-w * t) * (1 + w * t); };
const b = (p1, p2, s) => 3 * (1 - s) * (1 - s) * s * p1 + 3 * (1 - s) * s * s * p2 + s * s * s;
const bezY = ([x1, y1, x2, y2], u) => { let lo = 0, hi = 1, s = u; for (let i = 0; i < 40; i++) { const xs = b(x1, x2, s); if (xs < u) lo = s; else hi = s; s = (lo + hi) / 2; } return b(y1, y2, s); };
const GRID = Array.from({ length: 401 }, (_, i) => i / 400);
const pass2 = { press: [0.244, 0, 0.251, 0.672], present: [0.197, 0, 0.124, 0.808], dock: [0.232, 0, 0.18, 0.703], panel: [0.215, 0, 0.059, 1.288], bloom: [0.183, 0, 0.237, 1], world: [0.176, 0, 0.066, 1] };
for (const row of SPRING_PRESETS) {
  const H = springSettleDurationSeconds(row), z = row.dampingFraction;
  const M = z < 1 ? Math.exp((-z * Math.PI) / Math.sqrt(1 - z * z)) : 0;
  const cap = M > row.settleBand ? 1 + M : 1;
  const f = (u) => x(u * H, row.response, z);
  const err = (c) => GRID.reduce((m, u) => Math.max(m, Math.abs(f(u) - bezY(c, u))), 0);
  const peak = (c) => GRID.reduce((m, u) => Math.max(m, bezY(c, u)), 0);
  const curve = (p) => [Math.min(1, Math.max(0, p[0])), 0, Math.min(1, Math.max(0, p[1])), p[2]];
  const cost = (p) => { const c = curve(p); const pk = peak(c); return err(c) + (pk > cap ? 10 * (pk - cap) : 0); };
  let best = null;
  for (const start of [[0.2, 0.2, 1], [0.15, 0.05, 1], [0.25, 0.25, 0.8], [0.3, 0.1, 1.1], [0.1, 0.3, 1]]) {
    let S = [start, ...start.map((_, i) => start.map((v, j) => (i === j ? v + 0.06 : v)))].map((p) => ({ p, c: cost(p) }));
    for (let it = 0; it < 900; it++) {
      S.sort((a, c) => a.c - c.c);
      const n = 3, cen = Array(n).fill(0);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cen[j] += S[i].p[j] / n;
      const w = S[n], at = (k) => cen.map((v, j) => v + k * (w.p[j] - v));
      const r = at(-1), rc = cost(r);
      if (rc < S[0].c) { const e = at(-2), ec = cost(e); S[n] = ec < rc ? { p: e, c: ec } : { p: r, c: rc }; }
      else if (rc < S[n - 1].c) S[n] = { p: r, c: rc };
      else { const k = at(0.5), kc = cost(k); if (kc < w.c) S[n] = { p: k, c: kc }; else S = S.map((s, i) => (i === 0 ? s : { p: s.p.map((v, j) => S[0].p[j] + 0.5 * (v - S[0].p[j])), c: 0 })).map((s, i) => (i === 0 ? s : { p: s.p, c: cost(s.p) })); }
    }
    S.sort((a, c) => a.c - c.c);
    if (!best || S[0].c < best.c) best = { c: S[0].c, curve: curve(S[0].p) };
  }
  const c = best.curve.map((v) => +v.toFixed(3));
  console.log(row.name.padEnd(8), `H ${H}s cap ${cap.toFixed(4)}`, `fit [${c}] err ${(err(c) * 100).toFixed(2)}% peak ${((peak(c) - 1) * 100).toFixed(2)}%`, `| pass-2 [${pass2[row.name]}] err ${(err(pass2[row.name]) * 100).toFixed(2)}% peak ${((peak(pass2[row.name]) - 1) * 100).toFixed(2)}%`);
}
