#!/usr/bin/env bash
# build.sh <tree> <rev:label>...: exports <rev> of a critic-r3 tree into trees/crit3-bld-<label>,
# adds both lane pages (round 1's tools/app as demo/__sl, the round-2 critic's page as
# demo/__c2), routes ?sl=1&s=<scenario> to the page that has the scenario, builds the
# demo under /<label>/ into trees/crit3-dist/<label>, and removes the export. No checkout
# anywhere. Run under the guard.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
DIR=$GU/docs/tranches/BL/design/slider-1112
T=$DIR/trees
tree=$1; shift
case "$tree" in "$T"/crit3-20|"$T"/crit3-12) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not its own root" >&2; exit 9; }
mkdir -p "$T/crit3-dist"
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    B="$T/crit3-bld-$label"
    rm -rf "$B"; mkdir -p "$B"
    git -C "$tree" archive --format=tar "$rev" | tar -x -C "$B"
    rm -f "$B/node_modules"; ln -s "$GU/node_modules" "$B/node_modules"
    mkdir -p "$B/demo/__sl" "$B/demo/__c2"
    cp "$DIR/tools/app/entry.ts" "$DIR/tools/app/Page.vue" "$B/demo/__sl/"
    cp "$DIR/record/critic-r2/tools/app/entry.ts" "$DIR/record/critic-r2/tools/app/Page.vue" "$DIR/record/critic-r2/tools/app/vjsTouchIntent.ts" "$B/demo/__c2/"
    mv "$B/demo/main.ts" "$B/demo/main.demo.ts"
    cat > "$B/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("sl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    const c2 = ["one", "vjs", "ends2", "loupe"].includes(params.get("s") ?? "one");
    void (c2 ? import("./__c2/entry") : import("./__sl/entry")).then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$B" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$T/crit3-dist/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(git -C "$tree" rev-parse --short "$rev")" > "$T/crit3-dist/$label/REF.txt"
    rm -rf "$B"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
