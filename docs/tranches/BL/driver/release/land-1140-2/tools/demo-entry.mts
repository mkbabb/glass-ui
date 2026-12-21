// The lane's build wraps the demo's entry (build.sh): demo/main.ts boots a harness page
// on ?c=<name> and otherwise imports the demo's own entry, copied to demo/main.demo.ts.
// Imported that way it is no longer an entry, and the package's `"sideEffects": ["*.css"]`
// marks it side-effect free, so the bundler drops its boot and every demo route renders
// an empty #app. This plugin marks that one module as having side effects.
import type { Plugin } from "vite";

export const demoEntry = (): Plugin => ({
    name: "shape-1140:demo-entry-side-effects",
    enforce: "post",
    transform(code, id) {
        if (id.endsWith("/demo/main.demo.ts")) return { code, moduleSideEffects: true };
        return null;
    },
});
