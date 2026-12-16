#!/usr/bin/env bash
# film-c3.sh <engine> [build]: the round 3 critic's films. With `build`, builds v11.3.0 (RED)
# and the cure (GREEN) on trees/c3 with the harness pages first. Then, on each build, one
# browser per film: every cell of the lane's witness.mjs, witness3.mjs's thumb, thumb2 and
# swap2, and this round's `hand` (witness-c3.mjs). It launches a browser, so it runs in the
# guard's browser pool (WebKit under its lock):
#   ~/.claude/guard/guarded --timeout 60 -- tools/film-c3.sh chromium build
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- tools/film-c3.sh webkit
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$1"; shift
if [ "${1:-}" = "build" ]; then shift; "$HERE/build.sh" master red; "$HERE/build.sh" cure green; fi
D="$HERE/../../trees"
for L in red green; do
    node "$HERE/witness-c3.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "$L-hand"
done
for L in red green; do
    node "$HERE/witness3.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "$L-2f" --cells thumb,thumb2,swap2
done
for L in red green; do
    node "$HERE/witness.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "$L-all"
done
