#!/usr/bin/env bash
# build-bm5.sh <ref> <name>: BM-5's witness page (tools/bm5: part 1's page with the part 1
# critic's round 3 fixtures) built against trees/t at <ref> into trees/harness-<name>; the
# tree goes back to the branch it was on. Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
T=$L/trees/t
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
was=$(git -C "$T" branch --show-current)
git -C "$T" checkout -q "$1"
trap 'git -C "$T" checkout -q "$was"' EXIT
cd "$L/tools/bm5" && HARNESS_OUT="$L/trees/harness-$2" HARNESS_MINIFY=0 /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config vite.config.mjs
echo "built harness-$2 from $1 at $(git -C "$T" rev-parse --short HEAD)"
