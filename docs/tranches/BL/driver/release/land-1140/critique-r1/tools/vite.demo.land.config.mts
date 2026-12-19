// The tree's demo-dist config with tools/aliases.mts. From the tree:
//   node node_modules/vite/bin/vite.js build --config <this file>
import { mergeConfig } from "vite";
import base from "../../trees/c-head/demo/vite.demo-dist.config.ts";
import { aliases } from "./aliases.mts";

export default mergeConfig(base, { resolve: { alias: aliases } });
