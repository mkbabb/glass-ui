// Bundles fit-entry.ts into one IIFE (global `fit`) that node, headless Chromium and
// Playwright WebKit each run. B and C are the base and cure trees, R round 1's cure (its
// mint only); each tree's `@glass/*`
// resolves inside its own tree, and the story's barrel import resolves to the tree's maths
// leaf and mint, so the bundle holds no component.
import { resolve } from "node:path";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const TREES = { B: `${L}/trees/b3`, C: `${L}/trees/c3`, R: `${L}/trees/r3` };
const treeOf = (importer) =>
    importer?.startsWith(TREES.C + "/") ? TREES.C : importer?.startsWith(TREES.R + "/") ? TREES.R : TREES.B;
export default {
    root: `${L}/proof`,
    logLevel: "warn",
    cacheDir: `${L}/trees/fit-r3-cache`,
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
        outDir: `${L}/trees/fit-r3`,
        emptyOutDir: true,
        minify: false,
        lib: { entry: `${L}/proof/fit-entry.ts`, name: "fit", formats: ["iife"], fileName: () => "fit.iife.js" },
    },
};
