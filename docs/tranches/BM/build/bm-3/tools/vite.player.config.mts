// Bundles proof/player-entry.ts (the cure's player and keyframes.js 6.6.1) into one
// script for the witness page: proof/out/player-cure.js.
import { defineConfig } from "vite";
import { aliases } from "./vitest.cure.config.mts";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
export default defineConfig({
    root: L,
    logLevel: "warn",
    resolve: { alias: aliases },
    build: {
        outDir: `${L}/proof/out`,
        emptyOutDir: false,
        minify: false,
        lib: { entry: `${L}/proof/player-entry.ts`, formats: ["iife"], name: "player", fileName: () => "player-cure.js" },
    },
});
