// MEASURE-11 part H5 (RU-246): the three harness pages the master-shared specs open (release-10-1-3/harness.html for
// `:545`, release-10-1-5/harness.html for `:1228`, release-11-0-2/press-harness.html for `:493`), built over the tree's
// own src as a multi-page app (their imports are relative to src/), so the specs read them on a build. Copied into the
// tree as m11-harness.config.ts by m11/hbuild/hbuild11.sh; root is the tree, output dist-harness/, paths kept.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "./vite.targets";

const tree = __dirname;
export default defineConfig({
    root: tree,
    base: "/",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(tree, "dist-harness"),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                h1013: resolve(tree, "tests-visual/release-10-1-3/harness.html"),
                h1015: resolve(tree, "tests-visual/release-10-1-5/harness.html"),
                h1102: resolve(tree, "tests-visual/release-11-0-2/press-harness.html"),
            },
        },
    },
});
