// The sci70 lane's witness build: a page per cell over the tree's own src (the `@glass` alias), with
// the demo's CSS, the CSS target and the backdrop-filter fold the demo build uses. build.sh copies it
// into <tree>/w-src and builds it into <tree>/w-dist-<branch> (W_OUT).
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
                if (out.type === "asset" && out.fileName.endsWith(".css") && typeof out.source === "string")
                    out.source = normalizeBackdropFilterPairs(out.source);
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
    build: {
        cssTarget: glassCssTarget,
        outDir: resolve(tree, process.env.W_OUT ?? "w-dist"),
        emptyOutDir: true,
        assetsDir: "assets",
    },
});
