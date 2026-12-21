// The tree's browser-test config with tools/aliases.mts, so the browser witnesses read the
// head with the packages it ships with (keyframes.js 6.6.1, value.js 4.3.0, fourier 0.2.0),
// not the main checkout's. Run from the tree:
//   node node_modules/vitest/vitest.mjs run --config <this file> --no-file-parallelism
import { mergeConfig } from "vitest/config";
import base from "../../trees/t/vitest.browser.config.ts";
import { aliases } from "../aliases.mts";

export default mergeConfig(base, {
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/trees/t",
    resolve: { alias: aliases },
});
