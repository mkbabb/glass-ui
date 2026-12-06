// The record's fit witness (proof/fit-entry.ts) and the critic's adversarial rows, bundled
// against the critic's round-2 trees: B = k2b (release/11.2.0 at 544f552aa), C = k2c (with
// cure.patch), R = k2r (with proof/round-1.patch).
import { resolve } from "node:path";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const TREES = { B: `${L}/trees/k2b`, C: `${L}/trees/k2c`, R: `${L}/trees/k2r` };
const treeOf = (importer) =>
    importer?.startsWith(TREES.C + "/") ? TREES.C : importer?.startsWith(TREES.R + "/") ? TREES.R : TREES.B;
export default {
    root: `${L}/tools/critic-r2`,
    logLevel: "warn",
    cacheDir: `${L}/trees/fit-cache`,
    plugins: [{
        name: "critic-trees",
        enforce: "pre",
        resolveId(source, importer) {
            if (/^[BCR]\//.test(source)) return this.resolve(resolve(TREES[source[0]], source.slice(2)), importer, { skipSelf: true });
            if (source === "@glass/components/fourier-field") return `\0barrel:${treeOf(importer)}`;
            if (source.startsWith("@glass/")) return this.resolve(resolve(treeOf(importer), "src", source.slice(7)), importer, { skipSelf: true });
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
        outDir: `${L}/trees/fit-out`,
        emptyOutDir: true,
        minify: false,
        lib: { entry: `${L}/tools/critic-r2/fit-entry.ts`, name: "fit", formats: ["iife"], fileName: () => "fit.iife.js" },
    },
};
