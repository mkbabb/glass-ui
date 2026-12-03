// arrival.mjs: each spring row's arrival token (as scheme-spring.css computes it: -settle times
// its factor) against the sampled curve's last time outside 1 % of its end (0.5 ms steps).
// Run from a tree root: node --experimental-strip-types <this>.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const root = process.cwd();
const { SPRING_PRESETS } = await import(pathToFileURL(resolve(root, "src/composables/motion/spring/springPresets.ts")).href);
const { SpringProgress } = await import("@mkbabb/keyframes.js");
const css = readFileSync(resolve(root, "src/styles/tokens/scheme-spring.css"), "utf8");
for (const p of SPRING_PRESETS) {
    const settle = +new RegExp(`--spring-${p.name}-settle:\\s*([\\d.]+)s`).exec(css)[1];
    const factor = +new RegExp(`--spring-${p.name}-arrival-duration: calc\\(var\\(--spring-${p.name}-settle\\) \\* ([\\d.]+)`).exec(css)[1];
    const s = new SpringProgress({ response: p.response, dampingFraction: p.dampingFraction });
    s.target = 1;
    let last = 0;
    for (let t = 0.0005; t < 5; t += 0.0005) if (Math.abs(1 - s.tickToTime(t)) >= 0.01) last = t;
    s.dispose();
    const token = settle * factor;
    console.log(`${p.name.padEnd(8)} settle ${settle.toFixed(2)} s  factor ${factor.toFixed(4)}  token ${token.toFixed(4)} s  sampled 1 % ${last.toFixed(4)} s  token - sampled ${((token - last) * 1000).toFixed(1)} ms`);
}
