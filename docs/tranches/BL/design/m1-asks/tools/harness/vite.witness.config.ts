// Builds the asks' witness page (witness/m1.html) from the tree's own src, with the demo's
// plugins, into witness-dist/, with the cache inside the tree (never the shared
// node_modules the tree links to).
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";
import { darkModeStamp } from "../vite.dark-stamp";
import { glassCssTarget, glassLightningcss } from "../vite.targets";
import { normalizeBackdropFilterPairs } from "../vite.style-fold";

const root = resolve(__dirname, "..");

function normalizeCss(): Plugin {
    return {
        name: "m1-witness:normalize-backdrop-filter",
        generateBundle(_o, bundle) {
            for (const out of Object.values(bundle)) {
                if (out.type === "asset" && out.fileName.endsWith(".css") && typeof out.source === "string") {
                    out.source = normalizeBackdropFilterPairs(out.source);
                }
            }
        },
    };
}

export default defineConfig({
    root,
    base: "/",
    cacheDir: resolve(root, ".vite-witness-cache"),
    resolve: { alias: { "@glass": resolve(root, "src") } },
    plugins: [tailwindcss(), vue(), darkModeStamp(), normalizeCss()],
    css: { lightningcss: glassLightningcss },
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(root, "witness-dist"),
        emptyOutDir: true,
        rolldownOptions: { input: { m1: resolve(root, "witness/m1.html") } },
    },
    preview: { host: "127.0.0.1", strictPort: true },
});
