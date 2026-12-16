// Builds the glide witness page against the lane's tree as it stands (the ref build.sh
// checked out).
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const here = new URL(".", import.meta.url).pathname;
export default defineConfig({
    root: here,
    base: "./",
    logLevel: "warn",
    cacheDir: resolve(here, "../../trees/c1-vite-cache"),
    plugins: [tailwindcss(), vue()],
    resolve: { alias: { "@glass": resolve(here, "../../trees/c1/src") } },
    build: {
        outDir: process.env.HARNESS_OUT,
        emptyOutDir: true,
        rollupOptions: { input: { harness: resolve(here, "harness.html"), probe: resolve(here, "probe.html") } },
        minify: false,
    },
});
