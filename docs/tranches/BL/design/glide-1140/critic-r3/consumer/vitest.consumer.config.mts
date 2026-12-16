// The site-style test above against trees/c3's src as it stands, in happy-dom with no setup
// file (glass's own setup stubs getAnimations; a site's does not).
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";
import { aliases } from "../../tools/aliases.mts";

const C = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/c3";
export default defineConfig({
    plugins: [vue()],
    root: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r3/consumer",
    resolve: {
        conditions: ["development", "module", "browser", "default"],
        alias: [{ find: "@glass", replacement: `${C}/src` }, ...aliases],
    },
    test: { environment: process.env.ENV ?? "happy-dom", globals: true, include: ["*.consumer.test.ts"] },
});
