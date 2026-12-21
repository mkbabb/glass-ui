// The ask-2 check harness: glass-ui 11.3.1 AS PUBLISHED (the npm tarball, unpacked in
// pkg/package), not the tag's source. Its own cache dir, so no run writes into the
// symlinked node_modules.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const dist = resolve(__dirname, "pkg/package/dist");

export default defineConfig({
    root: __dirname,
    cacheDir: resolve(__dirname, ".vite-cache"),
    resolve: {
        alias: [
            { find: /^@mkbabb\/glass-ui\/dock$/, replacement: `${dist}/dock.js` },
            { find: /^@mkbabb\/glass-ui\/dock-trigger$/, replacement: `${dist}/dock-trigger.js` },
            { find: /^@mkbabb\/glass-ui\/select$/, replacement: `${dist}/select.js` },
            { find: /^@mkbabb\/glass-ui\/motion$/, replacement: `${dist}/motion.js` },
        ],
        dedupe: ["vue"],
    },
    optimizeDeps: { entries: ["index.html"] },
    plugins: [tailwindcss(), vue()],
    server: { host: "127.0.0.1", strictPort: true },
});
