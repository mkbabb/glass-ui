// latch-bytes.mjs <dir>: bundles <dir>/entry.ts (the latch's two exports, `vue` left
// out) with rolldown, minified, and prints the raw and gzip -9 bytes.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { build } = require("rolldown");
const dir = process.argv[2];
await build({ cwd: dir, input: "./entry.ts", external: ["vue"], output: { file: `${dir}/out.js`, format: "esm", minify: true }, logLevel: "silent" });
const js = readFileSync(`${dir}/out.js`);
console.log(JSON.stringify({ raw: js.length, gzip: gzipSync(js, { level: 9 }).length }));
