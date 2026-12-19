// Builds entry.ts into trees/c2-out/player-<LABEL>.js and .css with the 11.4.0 packages.
import { defineConfig } from "vite";
import { aliases } from "../../../tools/aliases.mts";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const label = process.env.LABEL;
if (!label) throw new Error("LABEL=<name>");
export default defineConfig({
    root: `${L}/critique-r2/tools/player`,
    logLevel: "warn",
    resolve: { alias: aliases },
    build: {
        outDir: `${L}/trees/c2-out`,
        emptyOutDir: false,
        minify: false,
        cssCodeSplit: false,
        lib: { entry: `${L}/critique-r2/tools/player/entry.ts`, formats: ["iife"], name: "player", fileName: () => `player-${label}.js`, cssFileName: `player-${label}` },
    },
});
