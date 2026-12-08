// Builds the substrate harness (trees/r1/l3/) from one tree (L3_TREE) into L3_OUT, so the
// probe reads a static build and the tree is free for other work.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const tree = process.env.L3_TREE as string;
const out = process.env.L3_OUT as string;

export default defineConfig({
    root: tree,
    base: "/",
    plugins: [tailwindcss(), vue()],
    build: {
        outDir: out,
        emptyOutDir: true,
        rollupOptions: { input: { l3: resolve(tree, "l3/index.html") } },
    },
    logLevel: "warn",
});
