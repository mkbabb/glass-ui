// The lane's one page (tests-visual/mix-crash/mix-harness.html), built over the tree's
// own src with the library's CSS options. The output directory is MIX_OUT, so the base
// and the cure builds sit side by side. Vite's cache stays in the tree (.cache/vite).
// tools/build.sh copies this file into the tree as mix.config.ts.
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
        outDir: resolve(tree, process.env.MIX_OUT ?? "dist-mix"),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                mix: resolve(tree, "tests-visual/mix-crash/mix-harness.html"),
                press: resolve(tree, "tests-visual/release-11-0-2/press-harness.html"),
            },
        },
    },
});
