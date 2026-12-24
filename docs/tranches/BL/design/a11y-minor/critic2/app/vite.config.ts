import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
const tree = resolve(__dirname, `../../trees/${process.env.TREE ?? "a"}`);
export default defineConfig({
    root: __dirname,
    base: "./",
    cacheDir: resolve(__dirname, "../../trees/cache-c2"),
    resolve: { alias: { "@glass": resolve(tree, "src"), "~demo": resolve(tree, "demo"), "~tree": tree }, dedupe: ["vue", "reka-ui"] },
    plugins: [tailwindcss(), vue()],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { outDir: process.env.OUT, emptyOutDir: true, minify: false, cssTarget: ["chrome125", "safari18"] },
});
