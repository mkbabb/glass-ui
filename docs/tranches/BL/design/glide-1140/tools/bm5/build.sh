#!/usr/bin/env bash
# build.sh <ref> <label>: builds BM-5's own witness page (copied from BM/build/bm-5/witness,
# its paths pointed at this lane's tree) against <ref> of trees/t into trees/harness-<label>,
# then returns the tree to the branch it was on. Run through the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
T="$L/trees/t"
[ -d "$T/.git" ] || { echo "no tree" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
was="$(git -C "$T" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$T" checkout -q "$was"' EXIT
git -C "$T" checkout -q "$1"
cd "$L/tools/bm5" && HARNESS_OUT="$L/trees/harness-$2" HARNESS_MINIFY=0 \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built $2 from $1 at $(git -C "$T" rev-parse --short HEAD)"
