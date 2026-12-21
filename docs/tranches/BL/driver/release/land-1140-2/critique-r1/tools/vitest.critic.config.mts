// Critic round 1: the critic tree's vitest config with the 11.4.0 packages' aliases (tools/aliases.mts).
import { mergeConfig } from "vitest/config";
import base from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/trees/critic-r1/vitest.config.ts";
import { aliases } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/tools/aliases.mts";
export default mergeConfig(base, { root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/trees/critic-r1", resolve: { alias: aliases } });
