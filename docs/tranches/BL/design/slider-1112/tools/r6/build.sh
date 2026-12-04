#!/usr/bin/env bash
# build.sh <tree> <page> <rev:label>...: exports <rev> of a lane tree into trees/r6-bld-<label>,
# adds a critic's page under demo/__c2/ (<page>: `app`, the round-4 critic's first page, which
# its probe and round 3's read; `app4`, its dock and grab page; `app5`, the round-5 critic's
# page, a scrub whose wrapper captures the pointer as keyframes.js's does), builds the demo
# under /<label>/ into trees/r6-dist/<label> with a Vite cache of its own, and removes the
# export and the cache. No checkout anywhere. Run under the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
tree=$1 page=$2; shift 2
case "$page" in
  app|app4) APP=$DIR/record/critic-r4/tools/$page ;;
  app5) APP=$DIR/record/critic-r5/tools/app5 ;;
  *) echo "refused: $page" >&2; exit 9 ;;
esac
case "$tree" in "$T"/r6-20|"$T"/r2-12) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/r6-dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/r6-bld-$label" C="$T/r6-vite-$label"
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
    cat > "$B/demo/.r6-build.config.ts" <<'EOT'
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.R6_VITE_CACHE! });
EOT
    start=$(date +%s)
    ( cd "$B" && R6_VITE_CACHE="$C" node node_modules/vite/bin/vite.js build --config demo/.r6-build.config.ts --base "/$label/" --outDir "$T/r6-dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev") ($(basename "$tree")), page $page" > "$T/r6-dist/$label/REF.txt"
    rm -rf "$B" "$C"
    echo "built $label ($rev, $page) in $(( $(date +%s) - start )) s"
done
