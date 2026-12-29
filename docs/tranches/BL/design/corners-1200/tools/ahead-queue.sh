#!/usr/bin/env bash
# ahead-queue.sh <dist label> <engine> <log>: the witness over the build of this lane on the lanes ahead of it.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; cd "$S" || exit 1
G=~/.claude/guard/guarded; [ "$2" = webkit ] && G="$G --exclusive webkit"
for p in parts theme twelve; do for w in 390 1440; do
    $G --timeout 14 -- node tools/witness.mjs --engine "$2" --dist "trees/dist-$1" --api new --label "ahead-$p-$w" --cells "$p" --widths "$w" >> "$3" 2>&1
    echo "== exit $? ahead $p $w $2 $(date +%T)" >> "$3"
done; done; echo ALLDONE >> "$3"
