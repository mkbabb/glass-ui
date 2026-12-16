#!/usr/bin/env bash
# film3.sh <engine> [build] -- [witness options]
# Round 3's films. With `build`, builds v11.3.0 (the tree's master, RED), round 2's cure
# (`cure-r2`, R2) and round 3's cure (`cure`, GREEN) with the harness pages first. Then it
# films every cell of witness.mjs on RED and GREEN, and witness3.mjs's second-finger cells
# on RED, R2 and GREEN, one browser per film. It launches a browser, so it runs in the
# guard's browser pool (WebKit under its lock):
#   ~/.claude/guard/guarded --timeout 60 -- tools/film3.sh chromium build
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- tools/film3.sh webkit
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$1"; shift
if [ "${1:-}" = "build" ]; then shift; "$HERE/build.sh" master red; "$HERE/build.sh" cure-r2 r2; "$HERE/build.sh" cure green; fi
[ "${1:-}" = "--" ] && shift
for L in red r2 green; do
    node "$HERE/witness3.mjs" --dist "$HERE/../trees/dist-$L" --engine "$ENGINE" --label "$L-2f" "$@"
done
for L in red green; do
    node "$HERE/witness.mjs" --dist "$HERE/../trees/dist-$L" --engine "$ENGINE" --label "$L-r3" "$@"
done
