#!/usr/bin/env bash
# build.sh <tree> <rev:label>...: exports <rev> of a lane tree into trees/r4-bld-<label>, adds
# the critic's round-2 page (tools/r3/app, unchanged) under demo/__c2/, builds the demo under
# /<label>/ into trees/r4-dist/<label> with a Vite cache of its own (trees/r4-vite-<label>),
# and removes the export and the cache. No checkout anywhere. Run under the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
APP=$DIR/tools/r3/app
tree=$1; shift
case "$tree" in "$T"/r4-20|"$T"/r2-12) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/r4-dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/r4-bld-$label" C="$T/r4-vite-$label"
    rm -rf "$B" "$C"; mkdir -p "$B" "$C"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    rm -f "$B/node_modules"; ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__c2"
    cp "$APP/entry.ts" "$APP/Page.vue" "$APP/vjsTouchIntent.ts" "$B/demo/__c2/"
    mv "$B/demo/main.ts" "$B/demo/main.demo.ts"
    cat > "$B/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("sl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c2/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    cat > "$B/demo/.r4-build.config.ts" <<'EOT'
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.R4_VITE_CACHE! });
EOT
    start=$(date +%s)
    ( cd "$B" && R4_VITE_CACHE="$C" node node_modules/vite/bin/vite.js build --config demo/.r4-build.config.ts --base "/$label/" --outDir "$T/r4-dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev") ($(basename "$tree"))" > "$T/r4-dist/$label/REF.txt"
    rm -rf "$B" "$C"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
