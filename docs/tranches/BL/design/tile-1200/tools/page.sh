#!/bin/bash
# page.sh <commit> <label> [own|tile]: builds a witness page at a commit of trees/$TREE (t, or a with the lanes ahead) into trees/dist-<label>.
# own is this lane's page; tile is tile-minor's, for its own probe. Vite empties the folder it writes.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200; T="$D/trees/${TREE:-t}"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 2; }
grep -qx demo/__own "$D/trees/t/.git/info/exclude" || echo demo/__own >> "$D/trees/t/.git/info/exclude"
SRC="$D/tools/page"; [ "${3:-own}" = tile ] && SRC="$D/../tile-minor/tools/harness"
WAS="$(git -C "$T" symbolic-ref --short HEAD)"; [ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not committed"; exit 2; }
git -C "$T" checkout -q "$1"; trap 'git -C "$T" checkout -q "$WAS"' EXIT
mkdir -p "$T/demo/__own"; cp "$SRC"/* "$T/demo/__own/"
C="$D/tools/own.config.mts"; [ "${TREE:-t}" = t ] || { sed "s#trees/t#trees/$TREE#g" "$C" > "$D/tools/own.$TREE.config.mts"; C="$D/tools/own.$TREE.config.mts"; }
( cd "$T" && OWN_OUT="$D/trees/dist-$2" node node_modules/vite/bin/vite.js build --config "$C" --logLevel warn )
rm "$T/demo/__own/App.vue" "$T/demo/__own/entry.ts" "$T/demo/__own/h.css" "$T/demo/__own/index.html"
echo "built $1 -> dist-$2 $(du -sh "$D/trees/dist-$2" | cut -f1)"
