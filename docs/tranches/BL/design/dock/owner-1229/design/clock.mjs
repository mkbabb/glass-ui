// node clock.mjs: the clocks DESIGN.md gives for the dock's travels, from the dock row's closed form.
// The row is SPRING_PRESETS' "dock": response 0.30 s, damping 0.88 (release/12.0.0 at 5d01bf65a,
// src/composables/motion/spring/springPresets.ts:85-87). A travel starts from rest unless a speed is given.
const R = 0.3, Z = 0.88, W = (2 * Math.PI) / R, WD = W * Math.sqrt(1 - Z * Z);
// What is left of a travel of 1 at time t, starting with speed v (in travels per second, toward the rest).
const left = (t, v = 0) => Math.exp(-Z * W * t) * (Math.cos(WD * t) + ((Z * W - v) / WD) * Math.sin(WD * t));
function read(px, v = 0) {
    let t90 = null, tHalf = 0, over = 0, step = 0, prev = 1;
    for (let i = 1; i <= 2000; i++) { const t = i / 1000, x = left(t, v);
        if (t90 === null && Math.abs(x) <= 0.1) t90 = t;
        if (Math.abs(x) * px > 0.5) tHalf = t + 0.001;
        over = Math.max(over, -x * px); }
    for (let f = 1; f <= 60; f++) { const x = left(f / 60, v); step = Math.max(step, Math.abs(prev - x)); prev = x; }
    return `${String(px).padStart(4)} px: 90 % at ${Math.round(t90 * 1000)} ms, within half a pixel at ${Math.round(tHalf * 1000)} ms (${Math.ceil(tHalf * 60)} frames at 60 Hz, ${Math.ceil(tHalf * 30)} at 30), passes its rest by ${over.toFixed(2)} px, largest share of the travel in one 60 Hz frame ${step.toFixed(3)}`;
}
console.log("the dock row (0.30 s, 0.88), from rest");
for (const px of [8, 48, 96, 184, 215, 300, 429]) console.log("  " + read(px));
console.log("first peak past the rest: " + (100 * Math.exp((-Z * Math.PI) / Math.sqrt(1 - Z * Z))).toFixed(2) + " % of the travel");
// The trade at the disc and the fades, as shares of an ease-in-out cubic-bezier(0.4, 0, 0.6, 1) and of --exit-curve.
const bez = (x1, y1, x2, y2) => (p) => { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, x = 3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3; x < p ? (lo = m) : (hi = m); } const m = (lo + hi) / 2; return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3; };
for (const [name, ms, c] of [["trade, leaving (90 ms)", 90, bez(0.4, 0, 0.6, 1)], ["trade, arriving (120 ms)", 120, bez(0.4, 0, 0.6, 1)], ["hover fill (120 ms, ease-standard 0.4 0 0.2 1)", 120, bez(0.4, 0, 0.2, 1)], ["ink trade (200 ms, ease-standard)", 200, bez(0.4, 0, 0.2, 1)], ["reduced fade (150 ms, exit curve 0.3 0.2 0.7 0.8)", 150, bez(0.3, 0.2, 0.7, 0.8)]]) {
    let step = 0, prev = 0; const n = Math.ceil(ms / (1000 / 60)); for (let f = 1; f <= n; f++) { const y = c(Math.min(1, (f * 1000) / 60 / ms)); step = Math.max(step, y - prev); prev = y; }
    console.log(`${name}: ${n} frames at 60 Hz, largest share in one frame ${step.toFixed(3)}`); }
