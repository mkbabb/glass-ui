// The critic's tree's vitest config with the stack's pinned packages (the build seat's
// aliases.mts). Run from trees/crit3: vitest run --config <this file> --maxWorkers=2.
import { mergeConfig } from "vitest/config";
import base from "../../trees/crit3/vitest.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140/trees/crit3",
    resolve: { alias: aliases },
});
