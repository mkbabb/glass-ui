// The runtime names each built script entry exports, as JSON: the shape of
// `scripts/data/surface.json`, which `tests/entry-surface.spec.ts` holds the build to.
// A new or removed name is written there by hand, so it is read before it ships.
//
//   node scripts/surface.mjs    prints this build's names (`npm run build` first)
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// A chunk imports its own sheet, which Node has no loader for.
registerHooks({
    load: (url, context, next) =>
        new URL(url).pathname.endsWith(".css")
            ? { format: "module", source: "", shortCircuit: true }
            : next(url, context),
});

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const surface = {};
for (const [subpath, value] of Object.entries(pkg.exports)) {
    if (typeof value !== "object" || !value.import) continue;
    const entry = await import(pathToFileURL(resolve(root, value.import)).href);
    surface[`${pkg.name}${subpath.slice(1)}`] = Object.keys(entry).sort();
}
console.log(JSON.stringify(surface, null, 4));
