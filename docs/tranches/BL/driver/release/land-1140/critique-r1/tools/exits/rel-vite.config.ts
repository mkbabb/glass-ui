// driver/private-vite-cache/rel-vite.config.ts, with the 11.4.0 packages from the landing's
// tools/aliases.mts (the tree's node_modules links to the main checkout's and is never
// installed into). Copied into the tree untracked as .rel-vite.config.ts.
import { mergeConfig } from "vite";
import base from "./vite.config";
import { aliases } from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/critique-r1/tools/aliases.mts";
export default mergeConfig(base, { cacheDir: process.env.GLASS_REL_VITE_CACHE!, optimizeDeps: { entries: ["index.html"] }, resolve: { alias: aliases } });
