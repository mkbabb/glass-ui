import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import {
    libraryEntries,
    libraryExternal,
    libraryFileName,
    vueOptions,
} from "./vite.library";
import { publishStyleAssets } from "./vite.style-assets";
import { partSheets, publishPartSheets } from "./vite.part-sheets";
import { baseSize } from "./vite.base-size";
import { glassCssTarget, glassLightningcss } from "./vite.targets";

export default defineConfig({
    plugins: [
        tailwindcss(),
        vue(vueOptions),
        partSheets(),
        publishPartSheets(),
        publishStyleAssets(),
    ],
    css: { lightningcss: glassLightningcss, postcss: { plugins: [baseSize()] } },
    build: {
        cssTarget: glassCssTarget,
        // The parts' sheets are written by `publishPartSheets`; Vite emits none.
        cssCodeSplit: true,
        sourcemap: false,
        lib: {
            entry: libraryEntries(__dirname),
            name: "GlassUI",
            fileName: libraryFileName,
            formats: ["es"],
        },
        rolldownOptions: {
            external: libraryExternal,
            // No `//#region src/…` comments: a chunk's text says nothing of where a file sits.
            experimental: { attachDebugInfo: "none" },
        },
    },
});
