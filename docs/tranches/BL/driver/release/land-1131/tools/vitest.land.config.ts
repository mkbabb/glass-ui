// test:browser in the landing's scratch tree with the tree's own Vite cache: the tree's
// node_modules is the main checkout's, whose .vite every lane shares. Copied into the tree,
// untracked, by tools/batch.sh.
import { resolve } from "node:path";
import browser from "./vitest.browser.config";

export default { ...browser, cacheDir: resolve(__dirname, ".cache/vitest-land") };
