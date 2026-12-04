// The critic's server-render cell: node, no DOM, no setup file; the `@glass` alias as the suite's.
import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [vue()],
    resolve: { alias: { "@glass": fileURLToPath(new URL("./src", import.meta.url)) } },
    test: { environment: "node", include: ["tests/critic2/c2-ssr.test.ts"] },
});
