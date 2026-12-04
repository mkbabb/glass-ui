#!/usr/bin/env bash
# build.sh <rev:label>...: exports <rev> of trees/r1 into trees/bld-<label>, adds the press
# page under demo/__sp/, builds the demo under /<label>/ into trees/dist/<label> with a Vite
# cache of its own, and removes the export and the cache. No checkout anywhere. Run under
# the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-press
T=$DIR/trees
tree=$T/r1
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/bld-$label" C="$T/vite-$label"
    rm -rf "$B" "$C"; mkdir -p "$B" "$C"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    rm -f "$B/node_modules"; ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__sp"
    cp "$DIR/tools/app/entry.ts" "$DIR/tools/app/Page.vue" "$B/demo/__sp/"
    mv "$B/demo/main.ts" "$B/demo/main.demo.ts"
    cat > "$B/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("sp")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__sp/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    cat > "$B/demo/.sp-build.config.ts" <<'EOT'
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.SP_VITE_CACHE! });
EOT
    start=$(date +%s)
    ( cd "$B" && SP_VITE_CACHE="$C" node node_modules/vite/bin/vite.js build --config demo/.sp-build.config.ts --base "/$label/" --outDir "$T/dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev")" > "$T/dist/$label/REF.txt"
    rm -rf "$B" "$C"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
