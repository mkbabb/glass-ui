// The lane's one page (tests-visual/wcag/wcag-harness.html), built over the tree's own src
// with the library's CSS options. WCAG_OUT names the output, so the base, the cure and
// the cure over the mix-crash row sit side by side. tools/lib.sh copies this file into
// the tree as wcag.config.ts.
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
        outDir: resolve(tree, process.env.WCAG_OUT ?? "dist-wcag"),
        emptyOutDir: true,
        rollupOptions: { input: { wcag: resolve(tree, "tests-visual/wcag/wcag-harness.html") } },
    },
});
