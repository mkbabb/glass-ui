// The critic tree (trees/c) with its own vitest cache. From the tree:
//   node node_modules/vitest/vitest.mjs run --config <this file> --maxWorkers=2
import { mergeConfig } from "vitest/config";
import base from "../../trees/c2/vitest.config.ts";
import { aliases } from "./aliases.mts";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/trees/c2";

export default mergeConfig(base, {
    root: T,
    cacheDir: `${T}/.vite-cache`,
    resolve: { alias: aliases },
});
