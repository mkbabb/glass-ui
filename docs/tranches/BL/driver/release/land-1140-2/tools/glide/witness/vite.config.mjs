// The glide critic's round 3 witness pages (critic-r3/witness), built against this seat's
// trees/t as it stands (build.sh checks out the ref), with the 11.4.0 packages by alias.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { aliases } from "../../aliases.mts";

const here = new URL(".", import.meta.url).pathname;
export default defineConfig({
    root: here,
    base: "./",
    logLevel: "warn",
    cacheDir: resolve(here, "../../../trees/vite-cache-glide"),
    plugins: [tailwindcss(), vue()],
    resolve: { alias: [{ find: "@glass", replacement: resolve(here, "../../../trees/t/src") }, ...aliases] },
    build: {
        outDir: process.env.HARNESS_OUT,
        emptyOutDir: true,
        rollupOptions: { input: { harness: resolve(here, "harness.html"), probe: resolve(here, "probe.html") } },
        minify: false,
    },
});
