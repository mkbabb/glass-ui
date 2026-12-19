// Builds BM-5's witness page against the landing's tree as it stands, with the 11.4.0
// packages from ../../../tools/aliases.mts. Copied from BM-5's witness/vite.config.mjs.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { aliases } from "../../../tools/aliases.mts";

const here = new URL(".", import.meta.url).pathname;
export default defineConfig({
    root: here,
    base: "./",
    logLevel: "warn",
    cacheDir: resolve(here, "../../../trees/c2-out/vite-cache-bm5"),
    plugins: [tailwindcss(), vue()],
    resolve: { alias: [{ find: "@glass", replacement: resolve(here, "../../../trees/c2/src") }, ...aliases] },
    build: {
        outDir: process.env.HARNESS_OUT,
        emptyOutDir: true,
        rollupOptions: { input: resolve(here, "harness.html") },
        minify: process.env.HARNESS_MINIFY === "1",
    },
});
