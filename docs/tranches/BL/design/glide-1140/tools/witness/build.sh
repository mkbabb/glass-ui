#!/usr/bin/env bash
# build.sh <ref> <label>: builds the witness page against <ref> of the lane's one tree
# (trees/t, its own git root) into trees/harness-<label>, then returns the tree to the
# branch it was on. Run through the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
T="$L/trees/t"
ref="$1"
label="$2"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain)" ] || { echo "tree not clean" >&2; exit 3; }
was="$(git -C "$T" rev-parse --abbrev-ref HEAD)"
trap 'git -C "$T" checkout -q "$was"' EXIT
git -C "$T" checkout -q "$ref"
cd "$L/tools/witness" && HARNESS_OUT="$L/trees/harness-$label" \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built $label from $ref at $(git -C "$T" rev-parse --short HEAD)"
