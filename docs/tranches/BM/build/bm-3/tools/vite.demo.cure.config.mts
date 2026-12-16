// The tree's demo-dist config with keyframes.js 6.6.1 and value.js 4.3.0 from the lane's
// pkgs/, the versions the cure's lock pins. Passed with --config from the tree.
import { mergeConfig } from "vite";
import base from "../trees/t/demo/vite.demo-dist.config.ts";
import { aliases } from "./vitest.cure.config.mts";

export default mergeConfig(base, { resolve: { alias: aliases } });
