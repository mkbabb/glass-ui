// Bundles fold-entry.ts (which also pulls the build's proof/fit-entry.ts) against the critic's
// trees k1b (base) and k1c (cure). Same resolver as proof/vite.fit.config.mjs, other trees.
import { resolve } from "node:path";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const TREES = { B: `${L}/trees/k1b`, C: `${L}/trees/k1c`, D: `${L}/trees/k1d` };
const treeOf = (importer) => (importer?.startsWith(TREES.C + "/") ? TREES.C : TREES.B);
export default {
    root: `${L}/tools/critic-r1`,
    logLevel: "warn",
    cacheDir: `${L}/tools/critic-r1/.vite-cache`,
    resolve: { alias: { "@mkbabb/fourier": `${L}/trees/node_modules/@mkbabb/fourier/dist/index.js` } },
    plugins: [{
        name: "critic-trees",
        enforce: "pre",
        resolveId(source, importer) {
            if (source.startsWith("B/") || source.startsWith("C/") || source.startsWith("D/")) {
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
    }],
    build: {
        outDir: `${L}/tools/critic-r1/out`,
        emptyOutDir: true,
        minify: false,
        lib: { entry: `${L}/tools/critic-r1/fold-entry.ts`, name: "fold", formats: ["iife"], fileName: () => "fold.iife.js" },
    },
};
