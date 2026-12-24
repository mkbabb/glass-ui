// Builds demo/__tile/ in the lane's tree with the demo's plugins and stylesheet.
import { mergeConfig } from "vite";
import { resolve } from "node:path";
import base from "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/trees/t/demo/vite.demo-dist.config.ts";
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/trees/t";
const keep = (base.plugins as any[]).flat().filter((p) => !/pages-headers|pages-asset-miss|dark|boot|power|probe/.test((p?.name ?? "") + String(p?.transformIndexHtml?.handler ?? p?.transformIndexHtml ?? "").slice(0, 4000)));
export default mergeConfig({ ...base, plugins: keep }, {
    root: resolve(T, "demo/__tile"), base: "./", publicDir: false,
    build: { outDir: resolve(T, "dist-demo"), minify: false },
});
