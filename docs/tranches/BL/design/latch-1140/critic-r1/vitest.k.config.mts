// The critic's tree (trees/k) with the stack's pinned packages (../tools/aliases.mts).
// Run from the tree: vitest run --config <this file> --maxWorkers=2 <files>.
import { mergeConfig } from "vitest/config";
import base from "../trees/k/vitest.config.ts";
import { aliases } from "../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/trees/k",
    resolve: { alias: aliases },
});
