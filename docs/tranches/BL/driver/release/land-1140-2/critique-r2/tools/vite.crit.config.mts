// The round-2 critic's demo build: the critic tree's demo-dist config with the 11.4.0
// packages (the build seat's tools/aliases.mts) and the critic's harness entry
// (harness/main.ts copied over demo/main.ts in the critic's tree only).
import { mergeConfig } from "vite";
import base from "../../trees/critic-r2/demo/vite.demo-dist.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, { resolve: { alias: aliases } });
