// The critic tree's demo build with a harness entry (build-harness.sh), its Vite cache inside
// the tree, the 11.4.0 packages from part 1's pkgs/ (aliases.mts).
import { mergeConfig } from "vite";
import base from "../../trees/c2/demo/vite.demo-dist.config.ts";
import { aliases } from "./aliases.mts";
import { demoEntry } from "./demo-entry.mts";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/trees/c2";

export default mergeConfig(base, { cacheDir: `${T}/.vite-cache`, resolve: { alias: aliases }, plugins: [demoEntry()] });
