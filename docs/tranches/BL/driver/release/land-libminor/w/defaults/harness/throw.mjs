// throw.mjs: how far past its rest a release goes on the row it rides, by the hand's speed (unit travel).
import { createRequire } from "node:module"; const require = createRequire("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults/trees/w/package.json");
const { SpringProgress } = await import(require.resolve("@mkbabb/keyframes.js").replace(/\.cjs$/, ".js"));
const past = (response, z, v0) => { const s = new SpringProgress({ response, dampingFraction: z, initial: 0, initialVelocity: v0 }); s.target = 1; let m = 0; for (let t = 0; t < 2; t += 0.002) m = Math.max(m, s.tickToTime(t)); s.dispose(); return +(m - 1).toFixed(4); };
for (const [name, r, z] of [["dock", +process.argv[2], +process.argv[3]]]) for (const v of [0, 5, 10, 20, 40, 100]) { const w = (2 * Math.PI) / r; console.log(name, "speed", v, "as 11.4.0", past(r, z, v), "landed", past(r, 1, Math.min(v, w))); }
