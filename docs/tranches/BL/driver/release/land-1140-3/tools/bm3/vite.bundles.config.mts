// BM-3's two witness bundles from the landing's tree as it stands: WHICH=player gives
// trees/bm3w/proof/out/player-cure.js, WHICH=origin origin-cure.js. Run from the tree.
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { aliases } from "../aliases.mts";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3";
const which = process.env.WHICH;
if (which !== "player" && which !== "origin") throw new Error("WHICH=player|origin");
export default defineConfig({
    root: `${L}/tools/bm3`,
    cacheDir: `${L}/trees/vite-cache-bm3`,
    logLevel: "warn",
    plugins: which === "origin" ? [vue()] : [],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    resolve: { alias: [{ find: /^@glass\//, replacement: `${L}/trees/t/src/` }, ...aliases] },
    build: {
        outDir: `${L}/trees/bm3w/proof/out`,
        emptyOutDir: false,
        minify: false,
        lib: { entry: `${L}/tools/bm3/${which}-entry.ts`, formats: ["iife"], name: which, fileName: () => `${which}-cure.js` },
    },
});
