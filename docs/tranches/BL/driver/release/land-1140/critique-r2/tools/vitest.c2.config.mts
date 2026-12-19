// The critic's round 2 tree (trees/c2) with the 11.4.0 packages from ../../tools/aliases.mts.
import { mergeConfig } from "vitest/config";
import base from "../../trees/c2/vitest.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/c2",
    resolve: { alias: aliases },
});
