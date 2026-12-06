// critic round 3: the fit bundle over trees/k3b (B) and trees/k3c (C).
import { resolve } from "node:path";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const TREES = { B: `${L}/trees/k3b`, C: `${L}/trees/k3c` };
const treeOf = (importer) =>
    importer?.startsWith(TREES.C + "/") ? TREES.C : TREES.B;
export default {
    root: `${L}/tools/critic-r3`,
    logLevel: "warn",
    cacheDir: `${L}/trees/k3fit-cache`,
    plugins: [
        {
            name: "bm13-trees",
            enforce: "pre",
            resolveId(source, importer) {
                if (/^[BC]\//.test(source)) {
                    return this.resolve(resolve(TREES[source[0]], source.slice(2)), importer, { skipSelf: true });
                }
                // The witness reads the package the cure tree resolves, so the bundle holds one copy.
                if (source === "@mkbabb/fourier" && importer?.startsWith(`${L}/tools/critic-r3/`)) {
                    return this.resolve(source, `${TREES.C}/src/index.ts`, { skipSelf: true });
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
        outDir: `${L}/trees/k3fit`,
        emptyOutDir: true,
        minify: false,
        lib: { entry: `${L}/tools/critic-r3/fit-entry.ts`, name: "fit", formats: ["iife"], fileName: () => "fit.iife.js" },
    },
};
