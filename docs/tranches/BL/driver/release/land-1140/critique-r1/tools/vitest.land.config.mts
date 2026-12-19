// The tree's own vitest config with tools/aliases.mts. Run from the tree:
//   node node_modules/vitest/vitest.mjs run --config <this file> --maxWorkers=2
import { mergeConfig } from "vitest/config";
import base from "../../trees/c-head/vitest.config.ts";
import { aliases } from "./aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/c-head",
    resolve: { alias: aliases },
});
