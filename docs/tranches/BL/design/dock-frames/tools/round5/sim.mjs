// sim.mjs: the dock spring (response 0.3 s, ζ 0.88) and an exit clock stepped engine-free, on
// the frame sequences the cells make, under two clocks:
//   v11.1.1  keyframes.js's loop: a first step of 16.667 ms, then the whole time since the
//            last frame;
//   capped   round 5: each frame, the first included (from the set-out), advances by its
//            interval held to one 30 Hz frame.
// Per sequence: the largest one-frame change of either face (the leaving face
// clamp(0, 1 - p / 0.55, 1), the entering clamp(0, 1 - (1 - p) / 0.55, 1)) with the frame
// that carries it, the largest share of the travel in one of the first three frames, and when
// the morph lands (p within 0.5 % of 1, held); for the exit sequences, when a 180, 200 and
// 250 ms run's last frame comes after its call.
// Run: node tools/round5/sim.mjs (resolves keyframes.js from the main checkout).
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { SpringProgress } = await import(require.resolve("@mkbabb/keyframes.js"));
const F = 1000 / 60;
const CAP = 1000 / 30;
const clocks = {
  "v11.1.1": (dt, i) => (i === 0 ? 16.667 : dt),
  capped: (dt) => Math.min(dt, CAP),
};
const clamp = (x) => Math.max(0, Math.min(1, x));
function morph(intervals, clock) {
  const s = new SpringProgress({ response: 0.3, dampingFraction: 0.88 });
  s.reset(0, 0); s.target = 1;
  let t = 0, wall = 0, p0 = 0, face = { big: 0, frame: null, dt: null }, first3 = 0, landed = null;
  intervals.forEach((dt, i) => {
    wall += dt;
    t += clocks[clock](dt, i);
    const p = s.tickToTime(t / 1000);
    const step = Math.max(Math.abs(clamp(1 - p / 0.55) - clamp(1 - p0 / 0.55)), Math.abs(clamp(1 - (1 - p) / 0.55) - clamp(1 - (1 - p0) / 0.55)));
    if (step > face.big) face = { big: step, frame: i + 1, dt };
    if (i < 3) first3 = Math.max(first3, Math.abs(p - p0));
    p0 = p;
    if (Math.abs(1 - p) > 0.005) landed = null; else if (landed === null) landed = wall;
  });
  s.dispose();
  return { face: +face.big.toFixed(2), faceFrame: face.frame, faceDt: +(+face.dt).toFixed(1), plate3: +first3.toFixed(2), lands: landed === null ? null : Math.round(landed) };
}
function exit(firstMs, frame, clock) {
  // The call comes firstMs before the first frame; then frames every `frame` ms.
  const out = {};
  for (const ms of [180, 200, 250]) {
    let el = 0, wall = firstMs, k = 0;
    for (;;) {
      const dt = k === 0 ? firstMs : frame;
      if (k > 0) wall += frame;
      el += clock === "v11.1.1" ? (k === 0 ? 0 : Math.min(dt, F)) : Math.min(dt, CAP);
      k++;
      if (el >= ms || k > 80) break;
    }
    out[ms] = { lastFrame: Math.round(wall), frames: k };
  }
  return out;
}
const rep = (n, a) => Array.from({ length: n }, (_, i) => a[i % a.length]);
const seqs = {
  "120 Hz": [4, ...rep(60, [8.33])],
  "60 Hz": [8, ...rep(40, [F])],
  "45 Hz on 120 (17, 25)": [8, ...rep(40, [F, 25])],
  "45 Hz on 60 (17, 33)": [8, ...rep(40, [F, 2 * F])],
  "30 Hz": [8, ...rep(30, [2 * F])],
  "80 ms frames": [40, ...rep(20, [80])],
  "120 Hz, 80 ms in the arm": [88, ...rep(60, [8.33])],
  "120 Hz, 80 ms in the 2nd frame": [4, 88, ...rep(60, [8.33])],
  "120 Hz, 80 ms in the 3rd frame": [4, 8.33, 88, ...rep(60, [8.33])],
  "60 Hz, 80 ms in the 4th frame": [8, F, F, 88, ...rep(40, [F])],
  "60 Hz, 20 ms more in the 2nd, 80 ms in the 4th": [8, F + 20, F, 88, ...rep(40, [F])],
  "throttle-like 9..42": [12, 41, 9, 38, 12, 27, 10, 42, 9, 33, 18, 40, 11, 29, 9, 36, 14, 41, 9, 30, 12, 38, 10, 25, 9, 40, 12, 31, 9, 42, 10, 35],
};
const out = { morph: {}, exit: {} };
for (const [name, iv] of Object.entries(seqs)) out.morph[name] = Object.fromEntries(Object.keys(clocks).map((c) => [c, morph(iv, c)]));
for (const [name, [first, frame]] of Object.entries({ "80 ms frames, call 40 ms before the first": [40, 80], "80 ms frames, call 75 ms before the first": [75, 80], "30 Hz, call 17 ms before": [17, 2 * F], "120 Hz, call 4 ms before": [4, 8.33] })) {
  out.exit[name] = Object.fromEntries(Object.keys(clocks).map((c) => [c, exit(first, frame, c)]));
}
console.log(JSON.stringify(out, null, 1));
