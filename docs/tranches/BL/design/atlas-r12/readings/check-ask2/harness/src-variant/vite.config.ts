// The same check page on the tag's SOURCE (as the answer's harness serves it), to tell a
// build difference from a page difference. Its own cache dir.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassLightningcss } from "../../vite.targets";

const src = resolve(__dirname, "../../src");

export default defineConfig({
    root: __dirname,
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
    server: { host: "127.0.0.1", strictPort: true, fs: { allow: [resolve(__dirname, "../..")] } },
});
