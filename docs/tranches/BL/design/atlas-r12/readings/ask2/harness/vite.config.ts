// The ask-2 harness: glass-ui's source at v11.3.1, served under the published import paths
// (`@mkbabb/glass-ui/dock`, `/dock-trigger`, `/select`, `/motion`), so the example reads as a
// consumer writes it. Plugins as the tag's own vite.config.ts has them.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassLightningcss } from "../vite.targets";

const src = resolve(__dirname, "../src");

export default defineConfig({
    root: __dirname,
    // The tree's node_modules is a symlink to the main checkout's: a cache of its own here,
    // so a run never rewrites the main checkout's `node_modules/.vite`.
    cacheDir: resolve(__dirname, ".vite-cache"),
    resolve: {
        alias: [
            { find: "@glass", replacement: src },
            { find: /^@mkbabb\/glass-ui\/dock$/, replacement: `${src}/components/dock/index.ts` },
            { find: /^@mkbabb\/glass-ui\/dock-trigger$/, replacement: `${src}/components/dock/trigger.ts` },
            { find: /^@mkbabb\/glass-ui\/select$/, replacement: `${src}/components/select/index.ts` },
            { find: /^@mkbabb\/glass-ui\/motion$/, replacement: `${src}/composables/motion/index.ts` },
        ],
    },
    optimizeDeps: { entries: ["index.html"] },
    plugins: [tailwindcss(), vue()],
    css: { lightningcss: glassLightningcss },
    server: { host: "127.0.0.1", strictPort: true },
});
