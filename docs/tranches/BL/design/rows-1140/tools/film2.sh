#!/usr/bin/env bash
# film2.sh <engine> [build] -- [witness options]
# Round 2's films. With `build`, builds v11.3.0 (the tree's master, RED), round 1's cure
# (`cure-r1`, R1) and round 2's cure (`cure`, GREEN) with the harness pages first. Then it
# films every cell on RED and GREEN, and the swap cell on R1, one browser per film. It
# launches a browser, so it runs in the guard's browser pool (WebKit under its lock):
#   ~/.claude/guard/guarded --timeout 60 -- tools/film2.sh chromium build
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- tools/film2.sh webkit
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$1"; shift
if [ "${1:-}" = "build" ]; then shift; "$HERE/build.sh" master red; "$HERE/build.sh" cure-r1 r1; "$HERE/build.sh" cure green; fi
[ "${1:-}" = "--" ] && shift
for L in red green; do
    node "$HERE/witness.mjs" --dist "$HERE/../trees/dist-$L" --engine "$ENGINE" --label "$L-r2" "$@"
done
node "$HERE/witness.mjs" --dist "$HERE/../trees/dist-r1" --engine "$ENGINE" --label "r1-swap" --cells swap
