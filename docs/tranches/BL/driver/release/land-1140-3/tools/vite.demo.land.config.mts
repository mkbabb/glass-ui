// The tree's demo-dist config, its Vite cache inside the tree, with tools/aliases.mts. From the tree:
//   node node_modules/vite/bin/vite.js build --config <this file>
import { mergeConfig } from "vite";
import base from "../trees/t/demo/vite.demo-dist.config.ts";
import { aliases } from "./aliases.mts";

export default mergeConfig(base, { cacheDir: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/trees/t/.vite-cache", resolve: { alias: aliases } });
