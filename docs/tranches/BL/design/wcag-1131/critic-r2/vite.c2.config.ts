// The round-2 critic page, built over the tree's own src with the library's CSS options.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget, glassLightningcss } from "./vite.targets";

const tree = __dirname;
export default defineConfig({
    root: tree,
    base: "/",
    cacheDir: resolve(tree, ".cache/vite-crit"),
    plugins: [tailwindcss(), vue()],
    css: { lightningcss: glassLightningcss },
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(tree, process.env.CRIT_OUT ?? "dist-crit"),
        emptyOutDir: true,
        rollupOptions: { input: { crit: resolve(tree, "tests-visual/crit/c2-harness.html") } },
    },
});
