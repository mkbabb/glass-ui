#!/usr/bin/env bash
# queue.sh <cure label> <engine> <log>: the witness over the base's and the cure's builds, one guarded run a part.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; cd "$S" || exit 1
G=~/.claude/guard/guarded; [ "$2" = webkit ] && G="$G --exclusive webkit"
for c in "$1 new cure" "base-2 old base"; do set -- "$1" "$2" "$3" $c
    for p in parts theme twelve; do
        for w in 390 1440; do
            $G --timeout 14 -- node tools/witness.mjs --engine "$2" --dist "trees/dist-$4" --api "$5" --label "$6-$p-$w" --cells "$p" --widths "$w" >> "$3" 2>&1
            echo "== exit $? $6 $p $w $2 $(date +%T)" >> "$3"
        done
    done
done
echo ALLDONE >> "$3"
