// MEASURE-12 part H: every harness page the dock's published specs open (tests-visual/release-*/*.html, ro-loop's
// ro-harness.html), built over the tree's own src as one multi-page app, so G-14's specs and H.4's cause reads run on a
// build (RULINGS-10's rule for a clause that depends on timing). m11/hbuild's three-page form with the rest of the
// pages added. Copied into the tree as m12-hpages.config.ts by m12/build12.sh; root the tree, output $HP_OUT, paths kept.
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { glassCssTarget } from "./vite.targets";

const tree = __dirname;
const tv = resolve(tree, "tests-visual");
const input: Record<string, string> = {};
for (const d of readdirSync(tv, { withFileTypes: true })) {
    if (!d.isDirectory() || !/^(release-1[01]-|ro-loop$)/.test(d.name)) continue;
    for (const f of readdirSync(resolve(tv, d.name))) if (f.endsWith(".html") && !/-v1\d{3}\.html$/.test(f)) input[`${d.name}/${f}`.replace(/[^a-z0-9]+/gi, "_")] = resolve(tv, d.name, f);
}
export default defineConfig({
    root: tree,
    base: "/",
    resolve: { alias: { "@glass": resolve(tree, "src") } },
    plugins: [tailwindcss(), vue()],
    build: { cssTarget: glassCssTarget, outDir: resolve(tree, process.env.HP_OUT ?? "hdist"), emptyOutDir: true, sourcemap: true, rollupOptions: { input } },
});
