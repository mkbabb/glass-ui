// Each spring row's time to within 1 % of its end, beside its band settle and its horizon.
// Run from a tree root: node <this> (imports the tree's own presets and projection).
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const root = process.cwd();
const { SPRING_PRESETS } = await import(pathToFileURL(resolve(root, "src/composables/motion/spring/springPresets.ts")).href);
const P = await import(pathToFileURL(resolve(root, "src/composables/motion/spring/springProjection.ts")).href);
const { SpringProgress } = await import("@mkbabb/keyframes.js");
function lastOut(pair, band) {
    const s = new SpringProgress(pair); s.target = 1; let last = 0;
    for (let t = 0.0005; t < 5; t += 0.0005) if (Math.abs(1 - s.tickToTime(t)) >= band) last = t;
    s.dispose(); return last;
}
function firstCross(pair) {
    const s = new SpringProgress(pair); s.target = 1;
    for (let t = 0.0005; t < 5; t += 0.0005) if (s.tickToTime(t) >= 1) { s.dispose(); return t; }
    s.dispose(); return NaN;
}
for (const p of SPRING_PRESETS) {
    const pair = { response: p.response, dampingFraction: p.dampingFraction };
    console.log(p.name, JSON.stringify({ band: p.settleBand, bandSettle: P.springBandSettleSeconds(p), horizon: P.springSettleDurationSeconds(p), within1: +lastOut(pair, 0.01).toFixed(4), within2: +lastOut(pair, 0.02).toFixed(4), firstCross: firstCross(pair) }));
}
