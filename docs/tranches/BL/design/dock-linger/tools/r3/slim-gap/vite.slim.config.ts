// The round-3 witness build over the tree's own src (the `@glass` alias). Run from the tree root.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "../vite.targets";

const tree = resolve(__dirname, "..");
export default defineConfig({
    root: __dirname,
    base: "/slim/",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: { cssTarget: glassCssTarget, outDir: resolve(tree, "slim-gap-dist"), emptyOutDir: true, assetsDir: "assets" },
});
