#!/usr/bin/env bash
# build.sh <ref> <label>: builds the harness page at <ref> of trees/t to trees/dist-<label> (H=letter for the page of the value.js letter).
set -euo pipefail
L="$(cd "$(dirname "$0")/.." && pwd)"; T="$L/trees/t"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 2; }
grep -qx demo/__tile "$T/.git/info/exclude" || printf 'demo/__tile\ndist-demo\n' >> "$T/.git/info/exclude"
WAS="$(git -C "$T" symbolic-ref --short HEAD)"
git -C "$T" checkout -q "$1"
mkdir -p "$T/demo/__tile" && cp "$L/tools/${H:-harness}"/* "$T/demo/__tile/"
( cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/tools/vite.tile.config.mts" --logLevel warn ) || { git -C "$T" checkout -q "$WAS"; exit 1; }
rm "$T"/demo/__tile/*; rmdir "$T/demo/__tile"
OUT="$L/trees/dist-$2"; if [ -d "$OUT" ]; then rm -r "$OUT"; fi
mv "$T/dist-demo" "$OUT"
git -C "$T" checkout -q "$WAS"
echo "built $1 -> $OUT $(du -sh "$OUT" | cut -f1)"
