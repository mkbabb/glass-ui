// MEASURE-15 part H.3: the row, plate and search cells over a tree's own src (the `@glass` alias).
// Run from the tree root: node node_modules/vite/bin/vite.js build --config wpage/vite.page.config.ts
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "../vite.targets";

const tree = resolve(__dirname, "..");
export default defineConfig({
    root: __dirname,
    base: "./",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: { cssTarget: glassCssTarget, outDir: resolve(tree, process.env.PAGE_OUT ?? "rdist15"), emptyOutDir: true, assetsDir: "assets" },
});
