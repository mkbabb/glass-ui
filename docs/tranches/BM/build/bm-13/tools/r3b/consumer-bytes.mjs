// Minified and gzipped sizes of the two consumer builds, and which series functions each carries.
import { readFileSync, realpathSync } from "node:fs";
import { gzipSync } from "node:zlib";
const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13/trees/pkg4";
for (const t of ["b4", "c4"]) {
  const min = readFileSync(`${P}/consumer-${t}/out-min/field.js`);
  const raw = readFileSync(`${P}/consumer-${t}/out-raw/field.js`, "utf8");
  const has = (n) => new RegExp(`function ${n}\\b`).test(raw);
  console.log(t, "min", min.length, "gz", gzipSync(min).length, "gz9", gzipSync(min, { level: 9 }).length,
    "partialSumAt", has("partialSumAt"), "dftFromPoints", has("dftFromPoints"), "positionsAt", has("positionsAt"),
    "evaluateAt", has("evaluateAt"), "fromComponents", has("fromComponents"), "amplitudeOrder", has("amplitudeOrder"),
    "spectrumOf", has("spectrumOf"), "fft", /function (transform|fft)\b/.test(raw),
    "glass from", realpathSync(`${P}/consumer-${t}/node_modules/@mkbabb/glass-ui`));
}
