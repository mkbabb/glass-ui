// The witness page, built on a built package: PKG names its folder (dist/ and package.json).
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
const pkgDir = resolve(process.env.PKG!);
const pkg = JSON.parse(readFileSync(resolve(pkgDir, "package.json"), "utf8"));
const target = (id: string) => {
    const entry = pkg.exports[id.replace("@mkbabb/glass-ui", ".")];
    if (!entry) throw new Error(`no export ${id}`);
    return resolve(pkgDir, typeof entry === "string" ? entry : (entry.import ?? entry.default ?? entry.style));
};
const at = Object.keys(pkg.exports)
    .filter((k) => !k.includes("*"))
    .sort((a, b) => b.length - a.length)
    .map((k) => ({ find: new RegExp(`^@mkbabb/glass-ui${k.slice(1).replace(/[.]/g, "\\.")}$`), replacement: target(`@mkbabb/glass-ui${k.slice(1)}`) }));
export default defineConfig({
    root: __dirname,
    base: "./",
    logLevel: "warn",
    cacheDir: resolve(__dirname, "../../trees/cache"),
    resolve: { alias: at, dedupe: ["vue", "reka-ui"] },
    plugins: [tailwindcss(), vue()],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: { outDir: process.env.OUT, emptyOutDir: true, minify: false, cssTarget: ["chrome125", "safari18"] },
});
