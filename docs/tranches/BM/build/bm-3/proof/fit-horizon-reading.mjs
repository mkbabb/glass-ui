// fit-horizon-reading.mjs: the cure's generator fits each row's single cubic-bezier over its
// band settle; here the same fit runs over the row's 0.1 % settle (the length 11.1.2's
// horizon clock is built on), to read how far a single cubic then lands from the closed
// form. Writes readings/fit-horizon.json. Read-only.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const gen = await import(pathToFileURL(`${L}/trees/t/scripts/regen-spring-tokens.mjs`).href);
const out = {};
for (const row of gen.PRESETS) {
  const band = gen.springCurve(row);
  const horizon = gen.springCurve({ ...row, settleBand: 0.001 });
  out[row.name] = {
    overBandSettle: { seconds: band.settleSeconds, curve: band.css, fromClosedFormPct: +(band.distanceFromClosedForm * 100).toFixed(2) },
    overTenthPercentSettle: { seconds: horizon.settleSeconds, curve: horizon.css, fromClosedFormPct: +(horizon.distanceFromClosedForm * 100).toFixed(2) },
  };
  console.log(row.name.padEnd(8), `band ${band.settleSeconds}s ${out[row.name].overBandSettle.fromClosedFormPct}%`, `| 0.1 % ${horizon.settleSeconds}s ${out[row.name].overTenthPercentSettle.fromClosedFormPct}%`);
}
writeFileSync(`${L}/readings/fit-horizon.json`, JSON.stringify(out, null, 1));
