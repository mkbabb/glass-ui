// BM-13's fit bundle (its proof/vite.fit.config.mjs), for the 11.4.0 landing's head: B is
// release/11.4.0's base (trees/b13/base, an archive), C the landing's tree at its head
// (trees/t), R BM-13's round-1 cure on that base (trees/b13/r1). Run with the tree on `land`.
import { resolve } from "node:path";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const P = `${L}/pkgs/node_modules/@mkbabb`;
const TREES = { B: `${L}/trees/b13/base`, C: `${L}/trees/c-head`, R: `${L}/trees/b13/r1` };
const treeOf = (importer) =>
    importer?.startsWith(TREES.C + "/") ? TREES.C : importer?.startsWith(TREES.R + "/") ? TREES.R : TREES.B;
export default {
    root: `${L}/critique-r1/tools/bm13`,
    logLevel: "warn",
    cacheDir: `${L}/trees/b13/.vite-cache`,
    resolve: { alias: [{ find: /^@mkbabb\/fourier$/, replacement: `${P}/fourier/dist/index.js` }] },
    plugins: [
        {
            name: "bm13-trees",
            enforce: "pre",
            resolveId(source, importer) {
                if (/^[BCR]\//.test(source)) {
                    return this.resolve(resolve(TREES[source[0]], source.slice(2)), importer, { skipSelf: true });
                }
                if (source === "@glass/components/fourier-field") return `\0barrel:${treeOf(importer)}`;
                if (source.startsWith("@glass/")) {
                    return this.resolve(resolve(treeOf(importer), "src", source.slice(7)), importer, { skipSelf: true });
                }
                return null;
            },
            load(id) {
                if (!id.startsWith("\0barrel:")) return null;
                const t = id.slice(8);
                return `export * from ${JSON.stringify(t + "/src/components/fourier-field/math.ts")};\n` +
                    `export { mintSpectrum } from ${JSON.stringify(t + "/src/components/fourier-field/renderer/mint.ts")};\n`;
            },
        },
    ],
    build: {
        outDir: `${L}/trees/b13/out`,
        emptyOutDir: true,
        minify: false,
        lib: { entry: `${L}/critique-r1/tools/bm13/fit-entry.ts`, name: "fit", formats: ["iife"], fileName: () => "fit.iife.js" },
    },
};
