#!/usr/bin/env bash
# build.sh <ref> <label>: the glide critic's witness pages built against trees/t at <ref> into
# trees/glide-<label>; the tree goes back to the branch it was on. Run through the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
T="$L/trees/t"; ref="$1"; label="$2"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root" >&2; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean" >&2; exit 3; }
was="$(git -C "$T" branch --show-current)"
trap 'git -C "$T" checkout -q "$was"' EXIT
git -C "$T" checkout -q "$ref"
cd "$L/tools/glide/witness" && HARNESS_OUT="$L/trees/glide-$label" /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built glide-$label from $ref at $(git -C "$T" rev-parse --short HEAD)"
