// The witness build: the run-mark and caption pages only, over the tree's own src (the
// `@glass` alias), with the demo's CSS and the CSS target the library build uses.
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
    build: { cssTarget: glassCssTarget, outDir: resolve(tree, "slim-dist"), emptyOutDir: true, assetsDir: "assets" },
});
