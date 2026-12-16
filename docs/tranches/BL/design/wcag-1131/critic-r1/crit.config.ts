// The library build as vite.config.ts makes it, with the Vite cache inside the tree (the
// tree's node_modules is the main checkout's) and the output named by CRIT_OUT.
import { resolve } from "node:path";
import base from "./vite.config";

const tree = __dirname;
export default {
    ...base,
    cacheDir: resolve(tree, ".cache/vite"),
    build: { ...base.build, outDir: resolve(tree, process.env.CRIT_OUT ?? "dist") },
};
