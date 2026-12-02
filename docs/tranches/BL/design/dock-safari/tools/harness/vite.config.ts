// The witness page's build, copied into <tree>/demo/__safari/ by tools/build-tree.sh.
// Unminified, so a stack names the dock's measure functions.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const here = __dirname;
const tree = resolve(here, "../..");

export default defineConfig({
    root: here,
    base: "/",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: {
        outDir: resolve(tree, "dist-safari"),
        emptyOutDir: true,
        minify: false,
        sourcemap: false,
    },
});
