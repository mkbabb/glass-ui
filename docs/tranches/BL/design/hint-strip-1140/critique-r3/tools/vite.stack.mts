// The critic's tree's demo-dist config with the stack's pinned keyframes.js and value.js
// (the build seat's aliases.mts), for any ref on the 11.4.0 stack.
import { mergeConfig } from "vite";
import base from "../../trees/crit3/demo/vite.demo-dist.config.ts";
import { aliases } from "../../tools/aliases.mts";

export default mergeConfig(base, { resolve: { alias: aliases } });
