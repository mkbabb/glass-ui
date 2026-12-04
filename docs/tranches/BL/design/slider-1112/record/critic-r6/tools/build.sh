#!/usr/bin/env bash
# build.sh <tree> <page> <rev:label>...: exports <rev> of a critic tree into
# trees/crit6-bld-<label>, adds a page (<page>: app4, the round-4 critic's dock and grab page,
# or app5, this round's) under demo/__c2/, builds the demo under /<label>/ into
# trees/crit6-dist/<label> with a Vite cache of its own, and removes the export and the
# cache. No checkout anywhere. Run under the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
tree=$1 page=$2; shift 2
case "$page" in app4) APP=$DIR/record/critic-r4/tools/app4 ;; app5) APP=$DIR/record/critic-r5/tools/app5 ;; *) echo "refused: $page" >&2; exit 9 ;; esac
case "$tree" in "$T"/crit6-20|"$T"/crit6-12) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/crit6-dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/crit6-bld-$label" C="$T/crit6-vite-$label"
    rm -rf "$B" "$C"; mkdir -p "$B" "$C"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    rm -f "$B/node_modules"; ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__c2"
    cp "$APP"/*.ts "$APP"/*.vue "$B/demo/__c2/"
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
    cat > "$B/demo/.c6-build.config.ts" <<'EOT'
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.C6_VITE_CACHE! });
EOT
    start=$(date +%s)
    ( cd "$B" && C6_VITE_CACHE="$C" node node_modules/vite/bin/vite.js build --config demo/.c6-build.config.ts --base "/$label/" --outDir "$T/crit6-dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev") ($(basename "$tree")), page $page" > "$T/crit6-dist/$label/REF.txt"
    rm -rf "$B" "$C"
    echo "built $label ($rev, $page) in $(( $(date +%s) - start )) s"
done
