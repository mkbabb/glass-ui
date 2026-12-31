// node build.mjs <tree>: the figure's page from trees/<tree>, into trees/out/<tree>.
import { createRequire, registerHooks } from "node:module";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url));
registerHooks({ resolve(at, c, next) { try { return next(at, c); } catch (e) { if (at.startsWith(".")) return next(`${at}.ts`, c); throw e; } } });
const app = process.env.APP ?? "main";
for (const name of process.argv.slice(2)) {
    const out_name = app === "main" ? name : `${name}-${app}`, T = `${here}../trees/${name}`, require = createRequire(`${T}/package.json`);
    const { build } = await import(`${T}/node_modules/vite/dist/node/index.js`);
    const tailwind = (await import(`${T}/node_modules/@tailwindcss/vite/dist/index.mjs`)).default;
    const vue = (await import(`${T}/node_modules/@vitejs/plugin-vue/dist/index.mjs`)).default;
    const parts = existsSync(`${T}/vite.part-sheets.ts`) ? (await import(`${T}/vite.part-sheets.ts`)).partSheets() : [];
    const alias = [{ find: "@glass", replacement: `${T}/src` }, ...["vue", "reka-ui"].map((n) => ({ find: new RegExp(`^${n}$`), replacement: require.resolve(n).replace(/index\.js$/, n === "vue" ? "dist/vue.runtime.esm-bundler.js" : "index.js") }))];
    const source = { name: "tree", enforce: "pre", transform: (code, id) => id.includes("/app/app.css") ? code.replace("@tree", `../../trees/${name}`) : null };
    const out = await build({ configFile: false, logLevel: "warn", root: T, plugins: [source, tailwind(), vue(), ...parts], resolve: { alias, dedupe: ["vue", "reka-ui"] }, define: { "process.env.NODE_ENV": '"production"' },
        build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${here}app/${app}.ts`, formats: ["iife"], name: "wit" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
    let js = "", css = "";
    for (const o of [out].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += String(f.source));
    mkdirSync(`${here}../trees/out/${out_name}`, { recursive: true });
    writeFileSync(`${here}../trees/out/${out_name}/w.js`, js); writeFileSync(`${here}../trees/out/${out_name}/w.css`, css);
    console.log(name, js.length, css.length);
}
