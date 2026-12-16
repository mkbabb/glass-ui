// The critic's tree's own vitest config, with keyframes.js 6.6.1 and value.js 4.3.0 (the
// cure's lock) resolved from the lane's pkgs/, as tools/vitest.cure.config.mts does for the
// lane's tree. Run from the critic's tree: vitest run --config <this file>.
import { mergeConfig } from "vitest/config";
import base from "../trees/critic2/vitest.config.ts";

const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/pkgs/node_modules/@mkbabb";
export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3/trees/critic2",
    resolve: {
        alias: [
            { find: /^@mkbabb\/keyframes\.js$/, replacement: `${P}/keyframes.js/dist/keyframes.js` },
            { find: /^@mkbabb\/value\.js\/(.+)$/, replacement: `${P}/value.js/dist/subpaths/$1.js` },
        ],
    },
});
