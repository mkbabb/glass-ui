// The critic's witness build: the lane's page frame with the critic's mounts, over the tree's own src.
// OUT names the dist folder, so the base and the cure build into two folders of one tree.
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";
import { glassCssTarget } from "../vite.targets";
import { normalizeBackdropFilterPairs } from "../vite.style-fold";

const tree = resolve(__dirname, "..");
function fold(): Plugin {
    return {
        name: "w:fold",
        generateBundle(_o, bundle) {
            for (const out of Object.values(bundle)) {
                if (out.type === "asset" && out.fileName.endsWith(".css") && typeof out.source === "string") out.source = normalizeBackdropFilterPairs(out.source);
            }
        },
    };
}
export default defineConfig({
    root: __dirname,
    base: "/w/",
    cacheDir: resolve(tree, ".vite-w"),
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue(), fold()],
    build: { cssTarget: glassCssTarget, outDir: resolve(tree, process.env.OUT ?? "w-dist"), emptyOutDir: true, assetsDir: "assets" },
});
