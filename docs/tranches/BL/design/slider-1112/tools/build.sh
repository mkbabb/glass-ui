#!/usr/bin/env bash
# build.sh <tree> <rev:label>...: for each pair, exports <rev> of <tree> (a lane tree's
# own git root) into trees/bld-<label>, copies the lane page into demo/__sl/, wraps the
# demo entry so ?sl=1 boots the page, builds the demo under /<label>/ into
# trees/dist/<label>, and removes the export. No checkout is run anywhere.
# Run under the guard: guarded --timeout 40 -- tools/build.sh <tree> base:base ...
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
HERE=$DIR/tools
tree=$1; shift
case "$tree" in "$T"/*) ;; *) echo "refused: $tree is not under $T" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; exit 9; }
mkdir -p "$T/dist" "$DIR/record/cache"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/bld-$label"
    rm -rf "$B"; mkdir -p "$B"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    [ -e "$B/node_modules" ] || ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__sl"
    cp "$HERE/app/entry.ts" "$HERE/app/Page.vue" "$B/demo/__sl/"
    mv "$B/demo/main.ts" "$B/demo/main.demo.ts"
    cat > "$B/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("sl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__sl/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$B" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$T/dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev")" > "$T/dist/$label/REF.txt"
    rm -rf "$B"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
