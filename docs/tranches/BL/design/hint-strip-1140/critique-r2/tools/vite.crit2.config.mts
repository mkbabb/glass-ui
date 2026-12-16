// The critic tree's (trees/crit2) demo-dist config with the stack's pinned keyframes.js and
// value.js (the lane's tools/aliases.mts, read as it is).
import { mergeConfig } from "vite";
import base from "../../trees/crit2/demo/vite.demo-dist.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, { resolve: { alias: aliases } });
