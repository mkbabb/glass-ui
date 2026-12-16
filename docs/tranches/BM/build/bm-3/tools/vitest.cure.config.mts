// The tree's own vitest config, with `@mkbabb/keyframes.js` 6.6.1 and `@mkbabb/value.js`
// 4.3.0 (the versions the cure's lock pins) resolved from the lane's `pkgs/`, since the
// tree's node_modules links to the main checkout's 6.0.0 and 4.0.0 and is never installed
// into. Run from the tree: vitest run --config <this file>.
import { mergeConfig } from "vitest/config";
import base from "../trees/t/vitest.config.ts";

const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/pkgs/node_modules/@mkbabb";
export const aliases = [
    { find: /^@mkbabb\/keyframes\.js$/, replacement: `${P}/keyframes.js/dist/keyframes.js` },
    { find: /^@mkbabb\/value\.js\/(.+)$/, replacement: `${P}/value.js/dist/subpaths/$1.js` },
];
export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/trees/t",
    resolve: { alias: aliases },
});
