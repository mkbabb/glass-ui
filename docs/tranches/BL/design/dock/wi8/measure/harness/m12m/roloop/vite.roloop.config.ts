// MEASURE-11 part M (RU-197 as amended): ro-loop.spec.ts's harness page (tests-visual/ro-loop/ro-harness.html) built
// over the tree's own src, so ORCH line 5's WebKit leg reads the build's preview and not the dev server. Copied into the
// tree as m11m-roloop.config.ts by m11m/orch5b.sh; root is the tree, output $ROLOOP_OUT (default dist-roloop), paths kept.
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
        outDir: resolve(tree, process.env.ROLOOP_OUT ?? "dist-roloop"),
        emptyOutDir: true,
        sourcemap: true,
        rollupOptions: { input: { roloop: resolve(tree, "tests-visual/ro-loop/ro-harness.html") } },
    },
});
