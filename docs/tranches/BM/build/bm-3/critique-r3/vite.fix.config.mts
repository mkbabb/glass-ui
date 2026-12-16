// Round 3's critic: the settle player from the critic's own tree (the six rows applied on
// v11.3.0), with keyframes.js 6.6.1 from the lane's pkgs/, as one script for a probe page.
import { defineConfig } from "vite";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const P = `${L}/pkgs/node_modules/@mkbabb`;
export default defineConfig({
    root: `${L}/critique-r3`,
    logLevel: "warn",
    resolve: {
        alias: [
            { find: /^@mkbabb\/keyframes\.js$/, replacement: `${P}/keyframes.js/dist/keyframes.js` },
            { find: /^@mkbabb\/value\.js\/(.+)$/, replacement: `${P}/value.js/dist/subpaths/$1.js` },
        ],
    },
    build: {
        outDir: `${L}/critique-r3/out`,
        emptyOutDir: false,
        minify: false,
        lib: { entry: `${L}/critique-r3/player-fix-entry.ts`, formats: ["iife"], name: "player", fileName: () => "player-fix.js" },
    },
});
