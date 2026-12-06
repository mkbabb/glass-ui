// A consumer's build of one import, `FourierField` from `@mkbabb/glass-ui/fourier-field`,
// against a tree's built package (pkg/consumer-<tree>/node_modules/@mkbabb/glass-ui links
// the tree). Glass's peers stay external, as an app supplies them; glass and
// @mkbabb/fourier are bundled, as an app ships them. CONSUMER=b|c, MINIFY=0|1.
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13";
const t = process.env.CONSUMER;
const minify = process.env.MINIFY === "1";
export default {
    root: `${L}/trees/pkgk1/consumer-${t}`,
    logLevel: "warn",
    cacheDir: `${L}/trees/pkgk1/consumer-${t}/.vite-cache`,
    build: {
        outDir: `${L}/trees/pkgk1/consumer-${t}/out-${minify ? "min" : "raw"}`,
        emptyOutDir: true,
        minify,
        cssCodeSplit: false,
        lib: { entry: `${L}/trees/pkgk1/consumer-${t}/entry.js`, formats: ["es"], fileName: () => "field.js" },
        rolldownOptions: {
            external: [/^vue($|\/)/, "reka-ui", /^@vueuse\//, /^@mkbabb\/keyframes\.js/, /^@mkbabb\/value\.js/, "@lucide/vue"],
            output: { inlineDynamicImports: true },
        },
    },
};
