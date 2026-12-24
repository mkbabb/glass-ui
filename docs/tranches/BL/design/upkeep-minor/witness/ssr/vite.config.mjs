// The demo as a server render plus the page that hydrates it. SRC=<tree>, SSR_OUT=<dir>.
import { resolve } from "node:path"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const root = process.env.SRC; const req = createRequire(root + "/package.json");
const load = async (n) => (await import(pathToFileURL(req.resolve(n)).href)).default;
const vue = await load("@vitejs/plugin-vue"), tailwind = await load("@tailwindcss/vite");
const ssr = process.argv.includes("--ssr");
export default {
    root, base: "/", publicDir: false, mode: "development", cacheDir: process.env.SSR_OUT + "/cache",
    resolve: { alias: { "@glass": resolve(root, "src"), "@demo": resolve(root, "demo") } },
    define: { "process.env.NODE_ENV": '"development"', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "true" },
    plugins: [tailwind(), vue()],
    ssr: { noExternal: true, target: "node" },
    server: { fs: { strict: false } },
    build: {
        minify: false, emptyOutDir: true, outDir: `${process.env.SSR_OUT}/${ssr ? "server" : "client"}`, manifest: !ssr,
        rolldownOptions: { input: resolve(import.meta.dirname, ssr ? "server.ts" : "client.ts") },
    },
};
