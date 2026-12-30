// Builds demo/__own/index.html in a tree with the demo's plugins and stylesheet, into OWN_OUT. page.sh writes the tree's name in for trees/a.
import { mergeConfig } from "vite";
import { resolve } from "node:path";
import base from "../trees/a/demo/vite.demo-dist.config.ts";
const T = resolve(import.meta.dirname, "../trees/a");
const keep = (base.plugins as any[]).flat().filter((p) => !/pages-headers|pages-asset-miss|dark|boot|power|probe/.test((p?.name ?? "") + String(p?.transformIndexHtml?.handler ?? p?.transformIndexHtml ?? "").slice(0, 4000)));
export default mergeConfig({ ...base, plugins: keep }, {
    root: T, base: "/", publicDir: false,
    build: { outDir: process.env.OWN_OUT, emptyOutDir: true, minify: false, rollupOptions: { input: resolve(T, "demo/__own/index.html") } },
});
