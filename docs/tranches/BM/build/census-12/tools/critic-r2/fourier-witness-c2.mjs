// Round 2: the FourierField maths row, witnessed. Glass's own math.ts (the census tree) against @mkbabb/fourier's
// source (trees/r2-fourier-<ref>, from tools/r2/fourier-pkg.sh), on closed curves of 16 and 15 samples at t = 0.37.
// node tools/r2/fourier-witness.mjs   (prints only; Node's built-in type stripping runs the .ts files)
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const glass = await import(`${D}/trees/c2-24cb192d1/src/components/fourier-field/math.ts`);
const pkg = await import(`${D}/trees/c2-fourier-f62g/index.ts`);
const { readFileSync } = await import("node:fs");
const ref = readFileSync(`${D}/trees/c2-fourier-f62g/REF`, "utf8").trim();

// The curve: z(θ) = e^{2πiθ} + 0.45 e^{−2πi·2θ} + 0.6 e^{2πi·3θ} + 0.2 e^{−2πi·4θ} + 0.1 (a fixed sum, so the
// amplitude order (+1, +3, −2, −4, 0) differs from the frequency order (0, +1, −1, +2, −2, +3, …)).
const TERMS = [[0, 0.1, 0], [1, 1, 0], [-2, 0.45, 0.1], [3, 0.6, -0.2], [-4, 0.2, 0.05]];
const curve = (N) => Array.from({ length: N }, (_, n) => {
  let x = 0, y = 0;
  for (const [k, re, im] of TERMS) { const a = (2 * Math.PI * k * n) / N; x += re * Math.cos(a) - im * Math.sin(a); y += re * Math.sin(a) + im * Math.cos(a); }
  return [x, y];
});
const f = (v) => v.toFixed(6);
const pair = (p) => `(${f(p[0])}, ${f(p[1])})`;
const t = 0.37, K = 3;
for (const N of [16, 15]) {
  const pts = curve(N);
  const flat = Float64Array.from(pts.flat());
  const H = Math.floor(N / 2);
  const g = glass.dftFromPoints(pts);
  const s = pkg.spectrumOf(flat, H);
  const slots = s.c.length >> 1;
  const freqAt = (j) => (j === 0 ? 0 : j % 2 ? (j + 1) / 2 : -j / 2);
  console.log(`\nN = ${N}, harmonics = floor(N / 2) = ${H}; fourier ${ref}`);
  console.log(`  glass dftFromPoints order (${g.length} terms): ${g.slice(0, 7).map((c) => c.index).join(", ")}, …`);
  console.log(`  spectrumOf slots (${slots}):            ${Array.from({ length: 7 }, (_, j) => freqAt(j)).join(", ")}, …`);
  console.log(`  toComponents(spectrumOf) order:      ${pkg.toComponents(s).slice(0, 7).map((c) => c.index).join(", ")}, …`);
  let dmax = 0;
  for (let j = 0; j < Math.min(g.length, slots); j++) {
    dmax = Math.max(dmax, Math.abs(g[j].coefficient[0] - s.c[2 * j]), Math.abs(g[j].coefficient[1] - s.c[2 * j + 1]));
  }
  console.log(`  coefficients, glass term j against spectrum slot j: largest difference ${dmax.toExponential(2)}`);
  if (slots > g.length) console.log(`  the spectrum's last slot (frequency ${freqAt(slots - 1)}) holds (${s.c[2 * slots - 2]}, ${s.c[2 * slots - 1]}); glass leaves that term out`);
  const a = glass.partialSumAt(g, t, K);
  const ch = pkg.chainAt(s, t, K, { order: "frequency" });
  const b = [ch[2 * K], ch[2 * K + 1]];
  const c = pkg.evaluateAt(pkg.fromComponents(g), t, K);
  const cf = pkg.chainAt(s, t, K);
  console.log(`  partialSumAt(dftFromPoints(points), ${t}, ${K})               = ${pair(a)}`);
  console.log(`  chainAt(spectrumOf(flat, ${H}), ${t}, ${K}, { order: "frequency" }) last pair = ${pair(b)}`);
  console.log(`  evaluateAt(fromComponents(dftFromPoints(points)), ${t}, ${K})   = ${pair(c)}   (amplitude order)`);
  console.log(`  chainAt(spectrumOf(flat, ${H}), ${t}, ${K}) last pair (default order) = ${pair([cf[2 * K], cf[2 * K + 1]])}`);
  const pos = glass.positionsAt(g, t, K);
  let pd = 0;
  for (let i = 0; i <= K; i++) pd = Math.max(pd, Math.abs(pos[i][0] - ch[2 * i]), Math.abs(pos[i][1] - ch[2 * i + 1]));
  console.log(`  positionsAt(dftFromPoints(points), ${t}, ${K}) against chainAt(…, { order: "frequency" }): largest difference ${pd.toExponential(2)} over ${K + 1} points`);
  const fa = glass.partialSumAt(g, t), fb = pkg.evaluateAt(s, t);
  console.log(`  untruncated: partialSumAt = ${pair(fa)}, evaluateAt = ${pair(fb)}`);
}
