#!/usr/bin/env bash
# build-bm5.sh <ref> <name>: BM-5's witness page (tools/bm5, copied from BM-5's witness/) built
# against the tree at <ref> into trees/harness-<name>; the tree is left back on `land`. Run
# under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
git -C "$T" checkout -q "$1"
trap 'git -C "$T" checkout -q land' EXIT
cd "$L/critique-r1/tools/bm5" && HARNESS_OUT="$L/trees/harness-$2" HARNESS_MINIFY=0 /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built harness-$2 from $1 at $(git -C "$T" rev-parse --short HEAD)"
