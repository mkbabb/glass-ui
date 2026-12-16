// The round 3 critic tree's own vitest config with the stack's pinned packages (the lane's aliases).
import { mergeConfig } from "vitest/config";
import base from "../trees/c3/vitest.config.ts";
import { aliases } from "../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/c3",
    resolve: { alias: aliases },
});
