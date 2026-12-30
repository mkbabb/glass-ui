#!/bin/bash
# r4all.sh <build>: round 4's Chromium readings: every cell file on the cure, one browser at a time.
cd "$(dirname "$0")"; L=../readings; b=$1; shift; G="$HOME/.claude/guard/guarded --timeout 60 --"
for f in "${@:-sheet round3 round2 k-attack7 k-attack8 k-attack9}"; do for x in $f; do $G node $x.mjs chromium --build=$b > $L/$x-$b-chromium.txt 2>&1; done; done
echo done > $L/r4all-$b.done
