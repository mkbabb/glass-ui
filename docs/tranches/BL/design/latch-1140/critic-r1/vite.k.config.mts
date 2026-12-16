// The critic's tree's demo-dist config with the stack's pinned packages.
import { mergeConfig } from "vite";
import base from "../trees/k/demo/vite.demo-dist.config.ts";
import { aliases } from "../tools/aliases.mts";

export default mergeConfig(base, { resolve: { alias: aliases } });
