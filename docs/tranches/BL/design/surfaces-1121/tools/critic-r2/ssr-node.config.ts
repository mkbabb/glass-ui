// Node, no DOM, no setup file; the `@glass` alias and resolve conditions as the suite's.
import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [vue()],
    resolve: {
        conditions: ["development", "module", "default"],
        alias: { "@glass": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    cacheDir: process.env.CRITIC_CACHE,
    test: { environment: "node", include: ["tests/ssr1121/ssr-node.test.ts"] },
});
