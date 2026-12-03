#!/usr/bin/env bash
# build.sh <tree> <rev:label>...: exports <rev> of a critic tree into trees/crit-bld-<label>,
# adds the critic page under demo/__cr/, builds the demo under /<label>/ into
# trees/crit-dist/<label>, and removes the export. No checkout anywhere.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
APP=$DIR/record/critic-r1/app
tree=$1; shift
case "$tree" in "$T"/crit-*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/crit-dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/crit-bld-$label"
    rm -rf "$B"; mkdir -p "$B"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    [ -e "$B/node_modules" ] || ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__cr"
    cp "$APP/entry.ts" "$APP/Page.vue" "$APP/vjsTouchIntent.ts" "$B/demo/__cr/"
    mv "$B/demo/main.ts" "$B/demo/main.demo.ts"
    cat > "$B/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("sl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__cr/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$B" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$T/crit-dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev")" > "$T/crit-dist/$label/REF.txt"
    rm -rf "$B"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
