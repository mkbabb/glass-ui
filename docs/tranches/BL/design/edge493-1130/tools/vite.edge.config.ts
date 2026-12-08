// The one page `release-11-0-2.spec.ts`'s edge test opens
// (tests-visual/release-11-0-2/press-harness.html), built over the tree's own src. Copied
// from the eleventh pass's m11/hbuild/vite.harness.config.ts and cut to that page; the
// output directory is EDGE_OUT (default dist-edge), so two builds can sit side by side.
// Vite's cache stays in the tree (.cache/vite), never in the shared node_modules.
// tools/build.sh copies it into the tree as edge.config.ts.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "./vite.targets";

const tree = __dirname;
const out = process.env.EDGE_OUT ?? "dist-edge";
export default defineConfig({
    root: tree,
    base: "/",
    cacheDir: resolve(tree, ".cache/vite"),
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(tree, out),
        emptyOutDir: true,
        rollupOptions: {
            input: { h1102: resolve(tree, "tests-visual/release-11-0-2/press-harness.html") },
        },
    },
});
