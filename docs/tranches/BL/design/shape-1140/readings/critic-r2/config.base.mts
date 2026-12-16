import { mergeConfig } from "vite";
import base from "../demo/vite.demo-dist.config.ts";
import { demoEntry } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/tools/demo-entry.mts";
export default mergeConfig(base, { plugins: [demoEntry()] });
