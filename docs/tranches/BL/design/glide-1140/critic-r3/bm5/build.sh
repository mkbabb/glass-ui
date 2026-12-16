#!/usr/bin/env bash
# build.sh <ref> <label>: builds BM-5's own witness page (the lane's copy, pointed at the
# round 3 critic's tree) against <ref> of trees/c3 into trees/harness-<label>, then returns
# the tree to the branch it was on. Run through the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
C="$L/trees/c3"
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "no tree" >&2; exit 2; }
[ -z "$(git -C "$C" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
was="$(git -C "$C" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$C" checkout -q "$was"' EXIT
git -C "$C" checkout -q "$1"
cd "$L/critic-r3/bm5" && HARNESS_OUT="$L/trees/harness-$2" HARNESS_MINIFY=0 \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built $2 from $1 at $(git -C "$C" rev-parse --short HEAD)"
