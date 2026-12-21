// The round-3 critic tree's vitest config with the build seat's tools/aliases.mts. Run from
// the critic tree: node node_modules/vitest/vitest.mjs run --config <this file> --maxWorkers=2
import { mergeConfig } from "vitest/config";
import base from "../../trees/critic-r3/vitest.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/trees/critic-r3",
    resolve: { alias: aliases },
});
