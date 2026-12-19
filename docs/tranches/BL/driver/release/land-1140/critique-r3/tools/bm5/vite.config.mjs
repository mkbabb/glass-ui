// The landing critic round 3: BM-5s witness page against trees/c3, from the landing seats tools/bm5.
// The 11.4.0 packages come from the landings aliases.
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
    cacheDir: resolve(here, "../../../trees/c3-vite-cache"),
    plugins: [tailwindcss(), vue()],
    resolve: { alias: [{ find: "@glass", replacement: resolve(here, "../../../trees/c3/src") }, ...aliases] },
    build: {
        outDir: process.env.HARNESS_OUT,
        emptyOutDir: true,
        rollupOptions: { input: resolve(here, "harness.html") },
        minify: process.env.HARNESS_MINIFY === "1",
    },
});
