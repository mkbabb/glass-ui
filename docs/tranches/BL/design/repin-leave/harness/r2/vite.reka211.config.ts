// The demo build on reka-ui 2.11.0, the version a consumer resolves under glass's
// `^2.10.1` range today (value.js's colour site runs it). Copied into <tree>/demo/ by
// build-tree.sh when REKA_DIR is set. reka resolves from REKA_DIR (read only, nothing is
// installed); vue and @vueuse resolve from the tree, so one copy of each loads.
import { resolve } from "node:path";
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";

const reka = process.env.REKA_DIR;
if (!reka) throw new Error("REKA_DIR is not set");
const root = resolve(__dirname, "..");

export default mergeConfig(base, {
    resolve: {
        alias: [{ find: /^reka-ui$/, replacement: resolve(reka, "dist/index.js") }],
        dedupe: ["vue", "@vueuse/core", "@vueuse/shared"],
    },
    build: { outDir: resolve(root, "dist-demo-211") },
});
