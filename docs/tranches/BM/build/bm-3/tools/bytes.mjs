// bytes.mjs: what the cure adds and frees, read on the two demo builds' main sheets (raw and
// gzip), on the spring-curve declarations alone, and on the player module minified, with its
// imports left out (what it adds to a site that already loads keyframes.js's spring code)
// and with keyframes.js's sampler in (what it adds to a route that loads none).
// Writes readings/bytes.json. Read-only.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { rolldown } = await import(require.resolve("rolldown"));
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const sheet = (label) => { const d = `${L}/builds/demo-${label}/assets`; const f = readdirSync(d).find((n) => /^index-.*\.css$/.test(n)); return readFileSync(`${d}/${f}`, "utf8"); };
const out = {};
for (const label of ["base", "cure"]) {
  const css = sheet(label);
  const curves = [...css.matchAll(/--spring-(press|present|dock|panel|bloom|world):[^;}]*/g)].map((m) => m[0]);
  out[label] = { sheetRaw: Buffer.byteLength(css), sheetGzip: gzipSync(css, { level: 9 }).length, curveDecls: curves.length, curveBytes: curves.reduce((s, c) => s + Buffer.byteLength(c), 0) };
}
out.delta = { sheetRaw: out.cure.sheetRaw - out.base.sheetRaw, sheetGzip: out.cure.sheetGzip - out.base.sheetGzip, curveBytes: out.cure.curveBytes - out.base.curveBytes };
const bundle = await rolldown({ input: `${L}/trees/t/src/composables/motion/spring/playSpring.ts`, external: (id) => id === "@mkbabb/keyframes.js" || /springPresets|motionTempo/.test(id), logLevel: "silent" });
const { output } = await bundle.generate({ format: "esm", minify: true });
const js = output[0].code;
out.player = { minified: Buffer.byteLength(js), gzip: gzipSync(js, { level: 9 }).length };
// The same player with keyframes.js 6.6.1's sampler bundled in (tree-shaken), value.js and
// glass's presets left out: what a route pays that loads no keyframes.js spring code.
const KF = `${L}/pkgs/node_modules/@mkbabb/keyframes.js/dist/keyframes.js`;
const withSampler = await rolldown({ input: `${L}/trees/t/src/composables/motion/spring/playSpring.ts`, resolve: { alias: { "@mkbabb/keyframes.js": KF } }, external: (id) => /^@mkbabb\/value\.js/.test(id) || /springPresets|motionTempo/.test(id), logLevel: "silent" });
const js2 = (await withSampler.generate({ format: "esm", minify: true })).output[0].code;
out.playerWithSampler = { minified: Buffer.byteLength(js2), gzip: gzipSync(js2, { level: 9 }).length };
writeFileSync(`${L}/readings/bytes.json`, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
