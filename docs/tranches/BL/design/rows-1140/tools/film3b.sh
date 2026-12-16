#!/usr/bin/env bash
# film3b.sh <engine>: round 3's swap2 cell (both fingers on swapped nodes) and the sizes
# reading, on the builds film3.sh made (RED, R2, GREEN), one browser per film:
#   ~/.claude/guard/guarded --timeout 30 -- tools/film3b.sh chromium
#   ~/.claude/guard/guarded --exclusive webkit --timeout 30 -- tools/film3b.sh webkit
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$1"
for L in red r2 green; do
    node "$HERE/witness3.mjs" --dist "$HERE/../trees/dist-$L" --engine "$ENGINE" --label "$L-swap2" --cells swap2
done
for L in red green; do
    node "$HERE/witness3.mjs" --dist "$HERE/../trees/dist-$L" --engine "$ENGINE" --label "$L-sizes" --cells sizes
done
