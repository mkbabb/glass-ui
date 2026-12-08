// swapnear.mjs <stacked png> <x> <y> [panels=3] [r=6]: the landed and rest panels' grey
// level (the green channel) along one row, x-r..x+r, and the rows above and below.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { PNG } = require("pngjs");
const img = PNG.sync.read(readFileSync(process.argv[2]));
const X = +process.argv[3], Y = +process.argv[4], n = +(process.argv[5] ?? 3), R = +(process.argv[6] ?? 6), gap = 6;
const h = (img.height - gap * (n - 1)) / n;
const g = (k, x, y) => img.data[((k * (h + gap) + y) * img.width + x) * 4 + 1];
for (const [name, k] of [["landed", n - 2], ["rest", n - 1]]) for (const y of [Y - 3, Y - 1, Y, Y + 3, Y + 4]) {
  const row = []; for (let x = X - R; x <= X + R; x++) row.push(String(g(k, x, y)).padStart(4));
  console.log(name.padEnd(7), `y${y}`.padEnd(5), row.join(""));
}
