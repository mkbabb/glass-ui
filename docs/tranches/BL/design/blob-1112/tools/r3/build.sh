#!/usr/bin/env bash
# build.sh <tree> <label>: builds the lane page from <tree>'s working files in place (a
# build tree of its own: the page goes into demo/__bl/ and demo/main.ts is wrapped so
# ?bl=1 boots it), under /<label>/ into trees/dist/<label>. Nothing is removed.
# Run under the guard: guarded --timeout 30 -- tools/r3/build.sh <tree> <label>
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees
tree=$1 label=$2
case "$tree" in "$T"/*) ;; *) echo "refused: $tree is not under $T" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: $tree is not its own root" >&2; exit 9; }
[ ! -e "$T/dist/$label" ] || { echo "refused: dist/$label exists" >&2; exit 9; }
mkdir -p "$tree/demo/__bl" "$T/dist"
cp "$D/tools/app/entry.ts" "$D/tools/app/Page.vue" "$tree/demo/__bl/"
[ -e "$tree/demo/main.demo.ts" ] || mv "$tree/demo/main.ts" "$tree/demo/main.demo.ts"
cat > "$tree/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("bl")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__bl/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
start=$(date +%s)
( cd "$tree" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$T/dist/$label" --logLevel warn )
echo "$(git -C "$tree" log -1 --format='%h %s')" > "$T/dist/$label/REF.txt"
echo "built $label in $(( $(date +%s) - start )) s"
