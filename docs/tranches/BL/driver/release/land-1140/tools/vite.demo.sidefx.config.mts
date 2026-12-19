// Is the eager graph's growth the alias's doing? The demo build of vite.demo.land.config.mts
// with `sideEffects: false` (each package's own manifest field) stated on every module under
// pkgs/, so a bundler that did not read it through the alias reads it here.
import { mergeConfig, type Plugin } from "vite";
import base from "./vite.demo.land.config.mts";
const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/pkgs/";
const pure: Plugin = {
    name: "pkgs-side-effects-false",
    enforce: "pre",
    async resolveId(source, importer, options) {
        const r = await this.resolve(source, importer, { ...options, skipSelf: true });
        return r && r.id.startsWith(P) ? { ...r, moduleSideEffects: false } : null;
    },
};
export default mergeConfig(base, {
    plugins: [pure],
    build: { outDir: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/trees/demo-sidefx", emptyOutDir: true },
});
