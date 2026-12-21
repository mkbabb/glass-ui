// The critic tree's browser-test config with aliases.mts, its dev cache inside the tree.
// From the tree:
//   node node_modules/vitest/vitest.mjs run --config <this file> --no-file-parallelism
import { mergeConfig } from "vitest/config";
import base from "../../trees/c2/vitest.browser.config.ts";
import { aliases } from "./aliases.mts";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/trees/c2";

export default mergeConfig(base, {
    root: T,
    cacheDir: `${T}/.vite-cache-browser`,
    resolve: { alias: aliases },
});
