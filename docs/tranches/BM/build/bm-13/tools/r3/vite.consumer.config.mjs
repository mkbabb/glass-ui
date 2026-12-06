// A consumer's build of one import, `FourierField` from `@mkbabb/glass-ui/fourier-field`,
// against a tree's packed tarball (trees/pkg3/consumer-<tree>/node_modules holds it and the
// fourier tarball; the folder has its own package.json, so nothing resolves to glass's own
// checkout). Glass's peers stay external, as an app supplies them; glass and
// @mkbabb/fourier are bundled, as an app ships them. CONSUMER=b3|c3, MINIFY=0|1.
const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13/trees/pkg3";
const t = process.env.CONSUMER;
const minify = process.env.MINIFY === "1";
export default {
    root: `${P}/consumer-${t}`,
    logLevel: "warn",
    cacheDir: `${P}/consumer-${t}/.vite-cache`,
    build: {
        outDir: `${P}/consumer-${t}/out-${minify ? "min" : "raw"}`,
        emptyOutDir: true,
        minify,
        cssCodeSplit: false,
        lib: { entry: `${P}/consumer-${t}/entry.js`, formats: ["es"], fileName: () => "field.js" },
        rolldownOptions: {
            external: [/^vue($|\/)/, "reka-ui", /^@vueuse\//, /^@mkbabb\/keyframes\.js/, /^@mkbabb\/value\.js/, "@lucide/vue"],
            output: { inlineDynamicImports: true },
        },
    },
};
