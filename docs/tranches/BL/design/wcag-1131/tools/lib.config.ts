// The library build as vite.config.ts makes it, with the Vite cache inside the tree (the
// tree's node_modules is the main checkout's). tools/pack.sh copies it in as lib.config.ts.
import { resolve } from "node:path";
import base from "./vite.config";

const tree = __dirname;
export default {
    ...base,
    cacheDir: resolve(tree, ".cache/vite-lib"),
    build: { ...base.build, outDir: resolve(tree, "dist") },
};
