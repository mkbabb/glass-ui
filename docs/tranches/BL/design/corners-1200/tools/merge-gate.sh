#!/usr/bin/env bash
# merge-gate.sh [n]: the merge order's build and its 72 cells, in one go. Branch onahead<n> of trees/t (tools/onahead.sh <n> lays it down
# on the newest cuts ahead; default 9) is built as a demo and as a library, the built sheets are read, and the witness runs in Chromium,
# then in WebKit. It stops at the first refusal of the guard. Nothing is deleted.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; cd "$S" || exit 1
N=${1:-9}; G=~/.claude/guard/guarded; L=readings/merge-gate-$N.log
step() { echo "== $(date '+%T') $*" | tee -a "$L"; "$@" >> "$L" 2>&1; local e=$?; echo "== exit $e" | tee -a "$L"; [ $e = 75 ] && { tail -3 "$L"; exit 75; }; return $e; }
[ -e "trees/dist-ahead-$N" ] || step $G --timeout 30 -- tools/build.sh "onahead$N" "ahead-$N" || exit 1
[ -e "trees/lib-ahead-$N" ] || step $G --timeout 30 -- tools/lib.sh "onahead$N" "ahead-$N" || exit 1
step python3 tools/dist.py "lib-ahead-$N"
bad=0
for e in chromium webkit; do
    X=""; [ $e = webkit ] && X="--exclusive webkit"
    # shellcheck disable=SC2086
    for p in parts own marks theme open twelve; do step $G $X --timeout 25 -- node tools/witness.mjs --engine $e --dist "trees/dist-ahead-$N" --label "ahead$N-$p" --cells $p || bad=1; done
done
grep -E '^(RED|GREEN)' "$L"; exit $bad
