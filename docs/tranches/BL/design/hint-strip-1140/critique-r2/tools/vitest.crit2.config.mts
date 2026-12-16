// The critic tree's (trees/crit2) own vitest config with the stack's pinned packages (the
// lane's tools/aliases.mts). Run from trees/crit2: vitest run --config <this> --maxWorkers=2.
import { mergeConfig } from "vitest/config";
import base from "../../trees/crit2/vitest.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140/trees/crit2",
    resolve: { alias: aliases },
});
