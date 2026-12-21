// The tree's demo-dist config with the 11.4.0 packages (aliases.mts) and the wrapped demo
// entry kept (demo-entry.mts, from the corners lane): the build for each lane's harness
// pages (build-harness.sh).
import { mergeConfig } from "vite";
import base from "../trees/t/demo/vite.demo-dist.config.ts";
import { aliases } from "./aliases.mts";
import { demoEntry } from "./demo-entry.mts";

export default mergeConfig(base, { resolve: { alias: aliases }, plugins: [demoEntry()] });
