// build.mjs <tree> <label>: the witness page over that tree's src, into builds/<label>
import fs from "node:fs";
import path from "node:path";
import { registerHooks } from "node:module";
// the tree's vite helpers import each other without an extension
registerHooks({ resolve(s, c, n) { try { return n(s, c); } catch (e) { if (s.startsWith(".") && !/\.\w+$/.test(s.replace(/.*\//, "").replace("vite.", ""))) return n(`${s}.ts`, c); throw e; } } });
const HERE = path.dirname(new URL(import.meta.url).pathname);
const [treeArg, label] = process.argv.slice(2);
const wt = path.resolve(treeArg);
const root = path.join(HERE, "builds", label);
fs.mkdirSync(root, { recursive: true });
const app = path.join(wt, ".witness-app");
fs.mkdirSync(app, { recursive: true });
for (const f of ["index.html", "main.ts", "App.vue", "Items.vue", "RowWords.vue"]) fs.copyFileSync(path.join(HERE, "app", f), path.join(app, f));
fs.writeFileSync(path.join(app, "probe.css"), `@import "tailwindcss" source("./");
@source "${wt}/src/components/**/*.vue";
@source "${wt}/src/components/**/*.ts";
@import "tw-animate-css";
@import "${wt}/src/styles/index.css";
html, body { margin: 0 } body { background: var(--background); color: var(--foreground); min-height: 100vh }
.plate { height: 150px; padding: 10px } .fieldrow { display: grid; gap: 16px; width: 340px; margin-bottom: 20px }
.ink { display: inline-block; width: 14px; height: 14px; margin: 3px }
.fg { background: var(--foreground) } .muted { background: var(--muted-foreground) } .strong { background: var(--muted-foreground-strong) }
.edge { background: color-mix(in oklab, var(--foreground) calc(var(--ink-perimeter) * 100%), transparent) }
.accent { background: var(--accent-foreground) } .featured { background: var(--tier-featured) } .saved { background: var(--tier-saved) }
`);
process.env.NODE_ENV = "production";
const nm = path.join(wt, "node_modules");
const { build } = await import(`${nm}/vite/dist/node/index.js`);
const vue = (await import(`${nm}/@vitejs/plugin-vue/dist/index.mjs`)).default;
const tailwindcss = (await import(`${nm}/@tailwindcss/vite/dist/index.mjs`)).default;
const { glassCssTarget } = await import(path.join(wt, "vite.targets.ts"));
const { normalizeBackdropFilterPairs } = await import(path.join(wt, "vite.style-fold.ts"));
// paths-1200: a part's sheet loads with its script, by this plugin and not by index.css
const parts = fs.existsSync(path.join(wt, "vite.part-sheets.ts")) ? (await import(path.join(wt, "vite.part-sheets.ts"))).partSheets() : [];
// it reads its table from the root, which is the tree and not the page
for (const p of parts) if (p.configResolved) { const h = p.configResolved; p.configResolved = function (c) { return (h.handler ?? h).call(this, { ...c, root: wt }); }; }
const pair = { name: "pair", generateBundle(_o, b) { for (const o of Object.values(b)) if (o.type === "asset" && o.fileName.endsWith(".css") && typeof o.source === "string") o.source = normalizeBackdropFilterPairs(o.source); } };
await build({ configFile: false, mode: "production", root: app, base: "./", cacheDir: path.join(wt, ".vite-witness"), logLevel: "warn", publicDir: false,
    plugins: [tailwindcss(), vue(), ...parts, pair], resolve: { alias: { "@glass": path.join(wt, "src") } },
    build: { outDir: root, emptyOutDir: true, cssTarget: glassCssTarget, target: "esnext", minify: false, reportCompressedSize: false, chunkSizeWarningLimit: 1e9 } });
fs.rmSync(app, { recursive: true });
console.log("built", label);
