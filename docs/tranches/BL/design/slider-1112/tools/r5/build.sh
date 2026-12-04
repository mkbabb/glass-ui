#!/usr/bin/env bash
# build.sh <tree> <page> <rev:label>...: exports <rev> of a lane tree into trees/r5-bld-<label>,
# adds a critic's page under demo/__c2/ (<page>: `app`, the round-4 critic's first page, for
# its probe and round 3's; `app4`, its second page, with a dock and a site's capture listener),
# builds the demo under /<label>/ into trees/r5-dist/<label> with a Vite cache of its own, and
# removes the export and the cache. No checkout anywhere. Run under the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
tree=$1 page=$2; shift 2
case "$page" in app|app4) APP=$DIR/record/critic-r4/tools/$page ;; *) echo "refused: $page" >&2; exit 9 ;; esac
case "$tree" in "$T"/r5-20|"$T"/r2-12) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/r5-dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/r5-bld-$label" C="$T/r5-vite-$label"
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
    cat > "$B/demo/.r5-build.config.ts" <<'EOT'
import { mergeConfig } from "vite";
import base from "./vite.demo-dist.config";
export default mergeConfig(base, { cacheDir: process.env.R5_VITE_CACHE! });
EOT
    start=$(date +%s)
    ( cd "$B" && R5_VITE_CACHE="$C" node node_modules/vite/bin/vite.js build --config demo/.r5-build.config.ts --base "/$label/" --outDir "$T/r5-dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev") ($(basename "$tree")), page $page" > "$T/r5-dist/$label/REF.txt"
    rm -rf "$B" "$C"
    echo "built $label ($rev, $page) in $(( $(date +%s) - start )) s"
done
