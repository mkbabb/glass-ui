// Builds the witness page against the lane's tree as it stands (base or cure).
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const here = new URL(".", import.meta.url).pathname;
export default defineConfig({
    root: here,
    base: "./",
    logLevel: "warn",
    cacheDir: resolve(here, "../../trees/c3/.vite-cache"),
    plugins: [tailwindcss(), vue()],
    resolve: { alias: { "@glass": resolve(here, "../../trees/c3/src") } },
    build: {
        outDir: process.env.HARNESS_OUT,
        emptyOutDir: true,
        rollupOptions: { input: resolve(here, "harness.html") },
        minify: process.env.HARNESS_MINIFY === "1",
    },
});
