#!/usr/bin/env bash
# build.sh <ref> <label>: builds the critic's witness pages against <ref> of trees/c3 into
# trees/harness-<label>, then returns the tree to the branch it was on. Run through the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
C="$L/trees/c3"
ref="$1"; label="$2"
[ -d "$C/.git" ] || { echo "no tree at $C" >&2; exit 2; }
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "not its own root" >&2; exit 2; }
[ -z "$(git -C "$C" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
was="$(git -C "$C" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$C" checkout -q "$was"' EXIT
git -C "$C" checkout -q "$ref"
cd "$L/critic-r3/witness" && HARNESS_OUT="$L/trees/harness-$label" \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built $label from $ref at $(git -C "$C" rev-parse --short HEAD)"
