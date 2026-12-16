// The landing's witness pages, built over the tree's own src with the library's CSS options
// (the WCAG lane's critic page config, critic-r2/vite.c2.config.ts, with its own cache):
// h (the press and crop page), wcag-harness (the WCAG lane's page, its tools/harness) and
// crit-harness (the dock lane's critic page, critic-r1/harness), copied unchanged.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget, glassLightningcss } from "./vite.targets";

const tree = __dirname;
export default defineConfig({
    root: tree,
    base: "/",
    cacheDir: resolve(tree, ".cache/vite-h"),
    plugins: [tailwindcss(), vue()],
    css: { lightningcss: glassLightningcss },
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(tree, process.env.H_OUT ?? "dist-h"),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                h: resolve(tree, "tests-visual/h/h.html"),
                wcag: resolve(tree, "tests-visual/h/wcag-harness.html"),
                crit: resolve(tree, "tests-visual/h/crit-harness.html"),
            },
        },
    },
});
