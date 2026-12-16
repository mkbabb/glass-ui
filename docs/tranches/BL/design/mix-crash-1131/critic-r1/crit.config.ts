// The critic's page and the release spec's press harness, built over the tree's own src
// with the library's CSS options (the build seat's vite.mix.config.ts, another input).
// Output: CRIT_OUT. Vite's cache stays in the tree. Copied into the tree as crit.config.ts.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget, glassLightningcss } from "./vite.targets";

const tree = __dirname;
export default defineConfig({
    root: tree,
    base: "/",
    cacheDir: resolve(tree, ".cache/vite"),
    plugins: [tailwindcss(), vue()],
    css: { lightningcss: glassLightningcss },
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(tree, process.env.CRIT_OUT ?? "dist-crit"),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                crit: resolve(tree, "tests-visual/crit/crit-harness.html"),
                press: resolve(tree, "tests-visual/release-11-0-2/press-harness.html"),
            },
        },
    },
});
