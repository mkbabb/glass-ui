// The tree's demo-dist config as v11.3.0 ships it, with demo-entry.mts, which keeps the
// wrapped demo entry's boot. Passed with --config from the tree when it is at master.
import { mergeConfig } from "vite";
import base from "../trees/t/demo/vite.demo-dist.config.ts";
import { demoEntry } from "./demo-entry.mts";

export default mergeConfig(base, { plugins: [demoEntry()] });
