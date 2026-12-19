// The tree's own vitest config with the landing's aliases, for trees/c3. Run from the tree:
//   node node_modules/vitest/vitest.mjs run --config <this file> --maxWorkers=2 <files>
import { mergeConfig } from "vitest/config";
import base from "../../trees/c3/vitest.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/c3",
    resolve: { alias: aliases },
});
