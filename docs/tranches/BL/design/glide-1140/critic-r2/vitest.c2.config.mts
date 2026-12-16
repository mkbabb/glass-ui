// The round 2 critic tree's own vitest config with the stack's pinned packages (the lane's aliases).
import { mergeConfig } from "vitest/config";
import base from "../trees/c2/vitest.config.ts";
import { aliases } from "../tools/aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/c2",
    resolve: { alias: aliases },
});
