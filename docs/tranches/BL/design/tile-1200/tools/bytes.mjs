// bytes.mjs <label>: a page that draws one Button, built on trees/x/pkg-<label> (that build's package.json and dist): its CSS and script, gzipped
import fs from "node:fs"; import { gzipSync } from "node:zlib"; import { createRequire } from "node:module"; import path from "node:path";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200", t = process.argv[2], N = fs.realpathSync(`${L}/trees/t/node_modules`), R = `${L}/trees/x/app-${t}`;
const req = createRequire(N + "/x.js"); const imp = (n, f) => import(path.join(N, n, f));
const { build } = await imp("vite", "dist/node/index.js"), vue = (await imp("@vitejs/plugin-vue", "dist/index.mjs").catch(() => imp("@vitejs/plugin-vue", "dist/index.js"))).default, tw = (await imp("@tailwindcss/vite", "dist/index.mjs")).default;
fs.mkdirSync(R + "/node_modules/@mkbabb", { recursive: true });
const link = (a, b) => { if (!fs.existsSync(b)) fs.symlinkSync(a, b); }; link(`${L}/trees/x/pkg-${t}`, R + "/node_modules/@mkbabb/glass-ui"); link(N, `${L}/trees/x/pkg-${t}/node_modules`);
for (const n of ["vue", "tailwindcss", "tw-animate-css"]) if (fs.existsSync(`${N}/${n}`)) link(`${N}/${n}`, `${R}/node_modules/${n}`);
fs.writeFileSync(R + "/package.json", '{"name":"one-button","type":"module"}'); fs.writeFileSync(R + "/index.html", '<!doctype html><div id="app"></div><script type="module" src="/main.js"></script>');
fs.writeFileSync(R + "/main.js", 'import "./site.css"; import { createApp, h } from "vue"; import { Button } from "@mkbabb/glass-ui/button"; createApp({ render: () => h(Button, null, () => "Save") }).mount("#app");\n'); fs.writeFileSync(R + "/site.css", '@import "tailwindcss" source(none);\n@import "@mkbabb/glass-ui/styles";\n');
await build({ root: R, configFile: false, logLevel: "error", plugins: [vue(), tw()], build: { outDir: `${R}/out`, emptyOutDir: true } });
const of = (x) => gzipSync(Buffer.concat(fs.readdirSync(R + "/out/assets").filter((f) => f.endsWith(x)).map((f) => fs.readFileSync(`${R}/out/assets/${f}`)))).length;
console.log(`${t} one-Button page: css ${of(".css")} js ${of(".js")}`);
