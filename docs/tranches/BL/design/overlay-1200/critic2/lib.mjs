// Builds the critic's page from trees/<c2|c2base>: node lib.mjs <tree>
import { createRequire } from "node:module"; import { mkdirSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
const here = fileURLToPath(new URL(".", import.meta.url)); const name = process.argv[2]; const T = `${here}../trees/${name}`;
const require = createRequire(`${T}/package.json`);
const { build } = await import(`${T}/node_modules/vite/dist/node/index.js`);
const tailwind = (await import(`${T}/node_modules/@tailwindcss/vite/dist/index.mjs`)).default; const vue = (await import(`${T}/node_modules/@vitejs/plugin-vue/dist/index.mjs`)).default;
const alias = [{ find: "@glass", replacement: `${T}/src` }, ...["vue", "reka-ui"].map((n) => ({ find: new RegExp(`^${n}$`), replacement: require.resolve(n).replace(/index\.js$/, n === "vue" ? "dist/vue.runtime.esm-bundler.js" : "index.js") }))];
const out = await build({ configFile: false, logLevel: "warn", root: T, plugins: [tailwind(), vue()], resolve: { alias, dedupe: ["vue", "reka-ui"] }, define: { "process.env.NODE_ENV": '"production"' }, build: { write: false, minify: false, cssCodeSplit: false, lib: { entry: `${here}app/main.ts`, formats: ["iife"], name: "wit" }, rollupOptions: { output: { inlineDynamicImports: true } } } });
let js = "", css = ""; for (const o of [out].flat()) for (const f of o.output) f.type === "chunk" ? (js += f.code) : f.fileName.endsWith(".css") && (css += String(f.source));
mkdirSync(`${here}out/${name}`, { recursive: true }); writeFileSync(`${here}out/${name}/w.js`, js); writeFileSync(`${here}out/${name}/w.css`, css); console.log(name, js.length, css.length);
