// The lane round-3 witness page over a tree src (the `@glass` alias). Run from the tree
// root: node node_modules/vite/bin/vite.js build --config page2/vite.page.config.ts
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "../vite.targets";

const tree = resolve(__dirname, "..");
export default defineConfig({
    root: __dirname,
    base: "/page/",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: { cssTarget: glassCssTarget, outDir: resolve(tree, process.env.PAGE_OUT ?? "page2-dist"), emptyOutDir: true, assetsDir: "assets" },
});
