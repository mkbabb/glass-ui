// The tree's own vitest config with the stack's pinned packages (aliases.mts). Run from
// the tree: vitest run --config <this file> --maxWorkers=2.
import { mergeConfig } from "vitest/config";
import base from "../trees/t/vitest.config.ts";
import { aliases } from "./aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140/trees/t",
    resolve: { alias: aliases },
});
