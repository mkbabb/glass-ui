// diffimg.mjs <a.png> <b.png> <out.png>: a, b and |a - b| x4 stacked, each scaled x3,
// and the diff's column profile (pixels over 12 per column) on stdout.
import { PNG } from "pngjs";
import { readFileSync, writeFileSync } from "node:fs";
const [a, b, out] = process.argv.slice(2);
const A = PNG.sync.read(readFileSync(a)), B = PNG.sync.read(readFileSync(b));
const W = A.width, H = A.height, S = 3;
const O = new PNG({ width: W * S, height: H * 3 * S });
const cols = new Array(W).fill(0);
const put = (img, x, y, r, g, bl) => { for (let dy = 0; dy < S; dy++) for (let dx = 0; dx < S; dx++) { const i = ((y * S + dy) * O.width + x * S + dx) * 4; O.data[i] = r; O.data[i + 1] = g; O.data[i + 2] = bl; O.data[i + 3] = 255; } };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = (y * W + x) * 4;
  put(O, x, y, A.data[i], A.data[i + 1], A.data[i + 2]);
  put(O, x, y + H, B.data[i], B.data[i + 1], B.data[i + 2]);
  const d = [0, 1, 2].map((k) => Math.abs(A.data[i + k] - B.data[i + k]));
  if (Math.max(...d) > 12) cols[x]++;
  put(O, x, y + 2 * H, ...d.map((v) => Math.min(255, v * 4)));
}
writeFileSync(out, PNG.sync.write(O));
console.log(cols.map((c, x) => (c ? `${x}:${c}` : "")).filter(Boolean).join(" "));
