#!/usr/bin/env bash
# film.sh <engine> [build] -- [witness options]
# With `build`, builds RED (v11.3.0, the tree's master) and GREEN (the cure) first, then
# films both with witness.mjs in <engine>, one browser per film. It launches a browser, so
# it runs in the guard's browser pool (WebKit under its exclusive lock):
#   ~/.claude/guard/guarded --timeout 60 -- tools/film.sh chromium build
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- tools/film.sh webkit
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$1"; shift
if [ "${1:-}" = "build" ]; then shift; "$HERE/build.sh" master red; "$HERE/build.sh" cure green; fi
[ "${1:-}" = "--" ] && shift
for L in red green; do
    node "$HERE/witness.mjs" --dist "$HERE/../trees/dist-$L" --engine "$ENGINE" --label "$L" "$@"
done
