// sim.mjs: the dock spring (response 0.3 s, ζ 0.88) and an exit clock stepped engine-free under
// candidate frame caps, on the frame sequences the critics read. Every motion here starts after
// a rest, so the estimate is empty (round 4's age) unless a sequence says it follows a motion.
//   r3     round 3: the longest of the last three, held to twice the shortest, at least a 60 Hz
//          frame, seeded at 60 Hz and kept with no age.
//   one    the second longest of the intervals noted since the page was last read (at most six),
//          held to twice the shortest, at least a 60 Hz frame; with one interval, that one.
//   two    the same, but a 60 Hz frame until two intervals are noted.
// Per sequence: the leaving face's largest one-frame change (clamp(0, 1 - p / 0.55, 1)), when the
// morph lands (p within 0.5 % of 1, held), and for the exit sequences when a 180, 200 and 250 ms
// run ends after its call.
// Run: node tools/round4/sim.mjs (resolves keyframes.js from the main checkout).
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { SpringProgress } = await import(require.resolve("@mkbabb/keyframes.js"));
const F = 1000 / 60;
const second = (w) => [...w].sort((a, b) => b - a)[1];
const caps = {
  r3: (w) => Math.max(F, Math.min(Math.max(...w.slice(-3)), 2 * Math.min(...w.slice(-3)))),
  one: (w) => (w.length ? Math.max(F, Math.min(w.length > 1 ? second(w.slice(-6)) : w[0], 2 * Math.min(...w.slice(-6)))) : F),
  two: (w) => (w.length > 1 ? Math.max(F, Math.min(second(w.slice(-6)), 2 * Math.min(...w.slice(-6)))) : F),
};
const seedOf = (cap, kept) => (cap === "r3" ? (kept ?? [F, F, F]) : kept ?? []);
function morph(intervals, cap, kept) {
  const s = new SpringProgress({ response: 0.3, dampingFraction: 0.88 });
  s.reset(0, 0); s.target = 1;
  const w = [...seedOf(cap, kept)];
  let t = 0, wall = 0, face = 1, step = 0, landed = null;
  intervals.forEach((dt, i) => {
    wall += dt;
    const d = Math.min(dt, caps[cap](w));
    if (i > 0) w.push(dt); // the first interval runs from the arm, not from a frame
    t += d;
    const p = s.tickToTime(t / 1000);
    const f = Math.max(0, Math.min(1, 1 - p / 0.55));
    step = Math.max(step, Math.abs(face - f)); face = f;
    if (Math.abs(1 - p) > 0.005) landed = null; else if (landed === null) landed = wall;
  });
  s.dispose();
  return { face: +step.toFixed(2), lands: landed === null ? null : Math.round(landed) };
}
function exit(firstMs, frame, cap, kept) {
  // The call comes firstMs before the first frame; then frames every `frame` ms.
  const out = {};
  for (const ms of [180, 200, 250]) {
    const w = [...seedOf(cap, kept)];
    let el = 0, wall = firstMs, k = 0, big = 0;
    for (;;) {
      const dt = k === 0 ? firstMs : frame;
      if (k > 0) wall += frame;
      const d = Math.min(dt, caps[cap](w));
      if (k > 0) w.push(dt);
      big = Math.max(big, d / ms);
      el += d; k++;
      if (el >= ms || k > 60) break;
    }
    out[ms] = { ends: Math.round(wall), past: Math.round(wall - ms), largest: +big.toFixed(2) };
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
  "30 Hz, the arm's frame 33 ms": [33, ...rep(30, [2 * F])],
  "120 Hz, 80 ms in the arm": [88, ...rep(60, [8.33])],
  "120 Hz, 80 ms in the 2nd frame": [4, 88, ...rep(60, [8.33])],
  "120 Hz, 80 ms in the 3rd frame": [4, 8.33, 88, ...rep(60, [8.33])],
  "60 Hz, 80 ms in the 4th frame": [8, F, F, 88, ...rep(40, [F])],
  "60 Hz, one 33 ms frame, then 80 ms in the 4th": [8, 2 * F, F, 88, ...rep(40, [F])],
  "60 Hz, one 33 ms frame, then 80 ms in the 3rd": [8, 2 * F, 88, ...rep(40, [F])],
  "120 Hz, two 42 ms frames, then 120 Hz": [4, 42, 42, ...rep(60, [8.33])],
  "throttle-like 9..42 (fixed draw)": [12, 41, 9, 38, 12, 27, 10, 42, 9, 33, 18, 40, 11, 29, 9, 36, 14, 41, 9, 30, 12, 38, 10, 25, 9, 40, 12, 31, 9, 42, 10, 35],
};
const out = { morph: {}, exit: {} };
for (const [name, iv] of Object.entries(seqs)) out.morph[name] = Object.fromEntries(Object.keys(caps).map((c) => [c, morph(iv, c)]));
// Round 3 kept the estimate: a motion after a slow stretch, on a fast page, under its kept cap.
const slow = [80, 80, 80];
out.morph["r3 kept 80 ms, then 120 Hz with 80 ms in the 2nd frame"] = { r3: morph([4, 88, ...rep(60, [8.33])], "r3", slow) };
for (const firstMs of [5, 40, 68]) {
  out.exit[`80 ms page after a rest, the call ${firstMs} ms before a frame`] = Object.fromEntries(Object.keys(caps).map((c) => [c, exit(firstMs, 83, c)]));
  out.exit[`80 ms page right after a motion, the call ${firstMs} ms before a frame`] = Object.fromEntries(Object.keys(caps).map((c) => [c, exit(firstMs, 83, c, c === "r3" ? [83, 83, 83] : [83, 83, 83, 83])]));
}
console.log(JSON.stringify(out, null, 1));
