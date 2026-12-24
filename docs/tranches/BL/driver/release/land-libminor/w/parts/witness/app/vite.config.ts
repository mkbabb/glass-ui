// A site that uses the built package as the README says: Tailwind, the styles, a scan of dist.
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { defineConfig } from "vite";
const pkg = resolve(__dirname, `../../trees/pkg-${process.env.PKG}`);
const need = createRequire(resolve(pkg, "../tree/package.json"));
const vue = need("@vitejs/plugin-vue").default;
const tailwind = (await import(need.resolve("@tailwindcss/vite"))).default;
// Tailwind reads `@source` as a path and resolves no alias in it.
const source = { name: "source", enforce: "pre" as const, transform: (code: string, id: string) => (id.endsWith("/app.css") ? code.replace("@glassdist", `${pkg}/dist`) : undefined) };
export default defineConfig({
    root: __dirname, base: "./", cacheDir: resolve(__dirname, "../../trees/cache"),
    resolve: {
        alias: [
            { find: /^@mkbabb\/glass-ui\/styles$/, replacement: resolve(pkg, "dist/styles/index.css") },
            { find: /^@mkbabb\/glass-ui\/(.+)$/, replacement: resolve(pkg, "dist/$1.js") },
        ],
        dedupe: ["vue", "reka-ui"],
    },
    plugins: [source, tailwind(), vue()],
    build: { outDir: process.env.OUT, emptyOutDir: true, minify: false, cssTarget: ["chrome125", "safari18"] },
});
