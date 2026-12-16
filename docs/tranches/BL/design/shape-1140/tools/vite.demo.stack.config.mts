// The tree's demo-dist config with the stack's pinned packages (aliases.mts). Passed with
// --config from the tree for any ref on the 11.4.0 stack. demo-entry.mts keeps the
// wrapped demo entry's boot.
import { mergeConfig } from "vite";
import base from "../trees/t/demo/vite.demo-dist.config.ts";
import { aliases } from "./aliases.mts";
import { demoEntry } from "./demo-entry.mts";

export default mergeConfig(base, { resolve: { alias: aliases }, plugins: [demoEntry()] });
