// bloom-path.mjs <response> <dampingFraction>: the spring's path at 120 Hz, as the detented
// sheet's slide samples it, for an open (0 to 1) and a close (1 to 0): when it first reaches
// its end, when it settles, and its peak and trough. It imports keyframes.js's SpringProgress,
// so it runs from a tree whose node_modules has the package:
//   cp bloom-path.mjs ../trees/r7-cure/ && (cd ../trees/r7-cure && node bloom-path.mjs 0.42 0.9)
// The `bloom` row is response 0.42, damping 0.9.
import { SpringProgress } from "@mkbabb/keyframes.js";
const [resp, damp] = process.argv.slice(2).map(Number);
for (const [from, to] of [[0, 1], [1, 0]]) {
  const s = new SpringProgress({ response: resp, dampingFraction: damp, initial: from, initialVelocity: 0, respectReducedMotion: false });
  s.target = to;
  let i = 0, first = null, peak = from, trough = from;
  for (; i < 360 && !s.settled; i++) { const q = s.tickDt(1000/120); if (first === null && (to === 1 ? q >= 1 : q <= 0)) first = i + 1; peak = Math.max(peak, q); trough = Math.min(trough, q); }
  console.log(`${from}->${to} settled at ${Math.round(i*1000/120)} ms, first reaches ${to} at ${first === null ? "never" : Math.round(first*1000/120) + " ms"}, peak ${peak.toFixed(4)}, trough ${trough.toFixed(4)}`);
  s.dispose();
}
process.exit(0);
