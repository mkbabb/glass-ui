// The glide critic's site-style test (critic-r3/consumer/) against this seat's trees/t src as
// it stands, in happy-dom with no setup file (glass's own setup stubs getAnimations; a
// site's does not).
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";
import { aliases } from "../../aliases.mts";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/trees/t";
export default defineConfig({
    plugins: [vue()],
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/tools/glide/consumer",
    cacheDir: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/trees/vite-cache-consumer",
    resolve: {
        conditions: ["development", "module", "browser", "default"],
        alias: [{ find: "@glass", replacement: `${T}/src` }, ...aliases],
    },
    test: { environment: "happy-dom", globals: true, include: ["*.consumer.test.ts"] },
});
