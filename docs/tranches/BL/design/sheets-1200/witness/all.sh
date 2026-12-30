#!/bin/bash
# all.sh <engine> <build>...: every cell file on each build, one browser at a time.
cd "$(dirname "$0")"; L=../readings; G=~/.claude/guard/guarded; e=$1; shift; x=""; [ "$e" = webkit ] && x="--exclusive webkit"
for b in "$@"; do for f in round2 sheet; do $G $x --timeout 30 -- node $f.mjs $e --build=$b > $L/$f-$b-$e.txt 2>&1; echo "exit $?" >> $L/$f-$b-$e.txt; done; done
