// Builds tools/player/entry.ts into trees/player/player-<LABEL>.js and .css, with the
// 11.4.0 packages from ../aliases.mts. Run from the tree, checked out at the label's ref.
import { defineConfig } from "vite";
import { aliases } from "../aliases.mts";

const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const label = process.env.LABEL;
if (!label) throw new Error("LABEL=<name>");
export default defineConfig({
    root: `${L}/critique-r1/tools/player`,
    logLevel: "warn",
    resolve: { alias: aliases },
    build: {
        outDir: `${L}/trees/player`,
        emptyOutDir: false,
        minify: false,
        cssCodeSplit: false,
        lib: { entry: `${L}/critique-r1/tools/player/entry.ts`, formats: ["iife"], name: "player", fileName: () => `player-${label}.js`, cssFileName: `player-${label}` },
    },
});
