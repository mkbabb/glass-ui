// Bundles proof/origin-entry.ts (the tree's own Dialog, opened from a control) into one
// script for the origin cell's page: proof/out/origin-<LABEL>.js. Run from the tree with
// the tree checked out at the label's ref; LABEL=cure resolves keyframes.js 6.6.1 and
// value.js 4.3.0 from pkgs/ (the cure's lock), LABEL=base the main checkout's, as v11.3.0's
// demo was built.
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { aliases } from "./vitest.cure.config.mts";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const label = process.env.LABEL;
if (label !== "base" && label !== "cure") throw new Error("LABEL=base|cure");
export default defineConfig({
    root: L,
    logLevel: "warn",
    plugins: [vue()],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    resolve: { alias: [{ find: /^@glass\//, replacement: `${L}/trees/t/src/` }, ...(label === "cure" ? aliases : [])] },
    build: {
        outDir: `${L}/proof/out`,
        emptyOutDir: false,
        minify: false,
        lib: { entry: `${L}/proof/origin-entry.ts`, formats: ["iife"], name: "origin", fileName: () => `origin-${label}.js` },
    },
});
