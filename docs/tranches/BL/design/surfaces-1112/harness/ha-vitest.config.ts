// Home Assistant's sheet_shadow test against the row 85 tree: the house's frontend at a2c896719
// with glass-ui's dialog and sheet entries taken from the cure's source, and one vue and one
// reka-ui (the house's) for both.
import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

const here = (path: string): string => fileURLToPath(new URL(path, import.meta.url));
const glass = process.env.GLASS_TREE!;
const nm = here("./node_modules");

export default defineConfig({
    plugins: [vue()],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    resolve: {
        alias: [
            { find: /^@mkbabb\/glass-ui\/dialog$/, replacement: `${glass}/src/components/dialog/index.ts` },
            { find: /^@mkbabb\/glass-ui\/sheet$/, replacement: `${glass}/src/components/sheet/index.ts` },
            { find: /^reka-ui$/, replacement: `${nm}/reka-ui` },
            { find: /^vue$/, replacement: `${nm}/vue` },
        ],
        dedupe: ["vue", "reka-ui"],
    },
    server: { fs: { allow: [here("."), here("../tests/frontend"), glass] } },
    test: {
        dir: here("../tests/frontend"),
        include: ["**/r15/sheet_shadow.test.ts"],
        environment: "node",
        maxWorkers: 2,
        css: false,
        server: { deps: { inline: [/@mkbabb\/glass-ui/, /glass-ui\/docs\/tranches/] } },
    },
});
