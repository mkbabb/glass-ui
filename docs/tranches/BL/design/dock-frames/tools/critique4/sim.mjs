// sim.mjs: the dock spring (response 0.3 s, ζ 0.88) stepped engine-free under three frame caps, on
// frame sequences the critic reads. Per sequence and cap: the largest one-frame change of the
// leaving face (clamp(0, 1 - p / 0.55, 1)), the spring time the longest frame covered, and when p
// first reaches 1 (the morph lands there), against the uncapped wall clock.
//   build   this patch: the longest of the last three intervals, held to twice the shortest, at
//           least a 60 Hz frame.
//   brief   the brief's: the shortest of the last three, at least a 60 Hz frame.
//   six     the second longest of the last six, held to twice the shortest of them, at least a
//           60 Hz frame (one dropped frame among six does not raise it; an alternating page does).
// Run: node tools/critique4/sim.mjs (resolves keyframes.js from the main checkout).
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { SpringProgress } = await import(require.resolve("@mkbabb/keyframes.js"));
const F = 1000 / 60;
const caps = {
  build: (r) => Math.max(F, Math.min(Math.max(...r.slice(-3)), 2 * Math.min(...r.slice(-3)))),
  brief: (r) => Math.max(F, Math.min(...r.slice(-3))),
  six: (r) => { const s = [...r.slice(-6)].sort((a, b) => b - a); return Math.max(F, Math.min(s[1] ?? s[0], 2 * Math.min(...s))); },
  none: () => Infinity,
};
function run(intervals, cap, seed = [F, F, F, F, F, F]) {
  const s = new SpringProgress({ response: 0.3, dampingFraction: 0.88 });
  s.reset(0, 0); s.target = 1;
  const recent = [...seed];
  let p = 0, t = 0, wall = 0, face = 1, step = 0, longest = 0, landed = null;
  intervals.forEach((dt, i) => {
    wall += dt;
    const c = caps[cap](recent);
    const d = Math.min(dt, c);
    if (i > 0) recent.push(dt); // the first interval runs from the arm, not a frame
    t += d;
    p = s.tickToTime(t / 1000);
    const f = Math.max(0, Math.min(1, 1 - p / 0.55));
    step = Math.max(step, Math.abs(face - f)); face = f;
    if (dt === Math.max(...intervals)) longest = Math.max(longest, d);
    if (landed === null && p >= 1) landed = wall;
  });
  s.dispose();
  return { faceStep: +step.toFixed(2), longFrameCovers: +longest.toFixed(1), landsMs: landed === null ? null : +landed.toFixed(0) };
}
const rep = (n, a) => Array.from({ length: n }, (_, i) => a[i % a.length]);
const seqs = {
  "120 Hz": [4, ...rep(60, [8.33])],
  "60 Hz": [8, ...rep(40, [F])],
  "45 Hz on 120 (17, 25)": [8, ...rep(40, [F, 25])],
  "45 Hz on 60 (17, 33)": [8, ...rep(40, [F, 2 * F])],
  "30 Hz": [8, ...rep(30, [2 * F])],
  "60 Hz, 80 ms in the 2nd frame": [8, 88, ...rep(40, [F])],
  "60 Hz, 80 ms in the 4th frame": [8, F, F, 88, ...rep(40, [F])],
  "60 Hz, one 33 ms frame, then 80 ms in the 4th": [8, 2 * F, F, 88, ...rep(40, [F])],
  "120 Hz, one 25 ms frame, then 80 ms in the 4th": [4, 25, 8.33, 88, ...rep(60, [8.33])],
};
const out = {};
for (const [name, iv] of Object.entries(seqs)) {
  out[name] = Object.fromEntries(Object.keys(caps).map((c) => [c, run(iv, c)]));
}
// A stale estimate: the last motion ran at 80 ms frames; this one starts on a 120 Hz page with an
// 80 ms second frame (the arm's long frame).
const stale = [80, 80, 80, 80, 80, 80];
out["stale 80 ms estimate, then 120 Hz with 80 ms in the 2nd frame"] = Object.fromEntries(Object.keys(caps).map((c) => [c, run([4, 88, ...rep(60, [8.33])], c, stale)]));
console.log(JSON.stringify(out, null, 1));
