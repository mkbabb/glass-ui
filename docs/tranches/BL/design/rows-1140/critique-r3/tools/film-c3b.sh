#!/usr/bin/env bash
# film-c3b.sh <engine> [steps]: the round 3 critic's films (second seat), on the builds
# trees/c3-<label>: red (v11.3.0), green (the cure) and trial (the cure with
# critique-r3/critic-trial.patch). Each step is <film>:<label>,<label>, where <film> is
# shadow (witness-c3.mjs), dip (the lane's dip cells), 2f (witness3.mjs's thumb, thumb2 and swap2) or all (every cell of
# the lane's witness.mjs). One browser per film, a context per cell, each closed in
# `finally`; each film serves its build from its own process and stops it. It launches a
# browser, so run it in the guard's browser pool, WebKit under its lock:
#   ~/.claude/guard/guarded --timeout 60 -- critique-r3/tools/film-c3b.sh chromium "shadow:red,green all:red,green"
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- critique-r3/tools/film-c3b.sh webkit "shadow:red,green,trial"
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ENGINE="$1"
STEPS="${2:-shadow:red,green 2f:red,green all:red,green}"
D="$(cd "$HERE/../../trees" && pwd)"
for step in $STEPS; do
    film="${step%%:*}"
    for L in $(echo "${step#*:}" | tr ',' ' '); do
        [ -d "$D/c3-$L" ] || { echo "no build at $D/c3-$L" >&2; exit 2; }
        case "$film" in
            shadow) node "$HERE/witness-c3.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "c3b-$L-shadow" --cells shadow ;;
            2f) node "$HERE/witness3.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "c3b-$L-2f" --cells thumb,thumb2,swap2 ;;
            dip) node "$HERE/witness.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "c3b-$L-dip" --cells dip ;;
            all) node "$HERE/witness.mjs" --dist "$D/c3-$L" --engine "$ENGINE" --label "c3b-$L-all" --cells dip,moving,lift,card,format,toggle,select,coarse,swap,glyph ;;
            *) echo "no film $film" >&2; exit 2 ;;
        esac
    done
done
