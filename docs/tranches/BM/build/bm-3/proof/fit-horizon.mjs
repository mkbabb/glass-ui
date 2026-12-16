// fit-horizon.mjs <tree>: for each row, the closest single cubic-bezier (y1 = 0, capped by LAW 0)
// against the closed form over horizons from the row's band settle to its 0.1 % settle, and the
// fit's largest distance from the closed form (the spring's own residual at the horizon included,
// since a cubic-bezier ends at 1). Read-only.
import { pathToFileURL } from "node:url";
const tree = process.argv[2];
const { SPRING_PRESETS } = await import(pathToFileURL(`${tree}/src/composables/motion/spring/springPresets.ts`).href);
const P = await import(pathToFileURL(`${tree}/src/composables/motion/spring/springProjection.ts`).href);
const x = (t, r, z) => { const w = (2 * Math.PI) / r; if (z < 1) { const wd = w * Math.sqrt(1 - z * z), e = Math.exp(-z * w * t); return 1 - e * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t)); } return 1 - Math.exp(-w * t) * (1 + w * t); };
const b = (p1, p2, s) => 3 * (1 - s) * (1 - s) * s * p1 + 3 * (1 - s) * s * s * p2 + s * s * s;
const bezY = ([x1, y1, x2, y2], u) => { let lo = 0, hi = 1, s = u; for (let i = 0; i < 30; i++) { const xs = b(x1, x2, s); if (xs < u) lo = s; else hi = s; s = (lo + hi) / 2; } return b(y1, y2, s); };
const GRID = Array.from({ length: 201 }, (_, i) => i / 200);
function fit(f, cap) {
  const err = (c) => GRID.reduce((m, u) => Math.max(m, Math.abs(f(u) - bezY(c, u))), 0);
  const peak = (c) => GRID.reduce((m, u) => Math.max(m, bezY(c, u)), 0);
  const curve = (p) => [Math.min(1, Math.max(0, p[0])), 0, Math.min(1, Math.max(0, p[1])), Math.min(p[2], cap === 1 ? 1 : 9)];
  const cost = (p) => { const c = curve(p); const pk = peak(c); return err(c) + (pk > cap ? 10 * (pk - cap) : 0); };
  let best = null;
  for (const start of [[0.2, 0.2, 1], [0.15, 0.05, 1], [0.25, 0.25, 0.8], [0.3, 0.1, 1.1]]) {
    let S = [start, ...start.map((_, i) => start.map((v, j) => (i === j ? v + 0.06 : v)))].map((p) => ({ p, c: cost(p) }));
    for (let it = 0; it < 500; it++) {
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
  return { c, err: err(c), peak: peak(c) };
}
for (const row of SPRING_PRESETS) {
  const z = row.dampingFraction, M = z < 1 ? Math.exp((-z * Math.PI) / Math.sqrt(1 - z * z)) : 0;
  const cap = M > row.settleBand ? 1 + M : 1;
  const band = P.springBandSettleSeconds(row), arrival = P.springArrivalSeconds(row), horizon = P.springSettleDurationSeconds(row);
  const line = [];
  for (const H of [band, arrival, (band + horizon) / 2, horizon].sort((a, c) => a - c)) {
    const r = fit((u) => x(u * H, row.response, z), cap);
    line.push(`${H.toFixed(3)}s→${(r.err * 100).toFixed(2)}%`);
  }
  console.log(row.name.padEnd(8), `band ${band} arrival ${arrival} horizon ${horizon} |`, line.join("  "));
}
