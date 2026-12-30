#!/bin/bash
# r4last.sh <build>: the page's Chromium cells once more, on the last source.
cd "$(dirname "$0")"; L=../readings; G="$HOME/.claude/guard/guarded --timeout 60 --"
for f in sheet round3 round2 k-attack7 k-attack8 k-attack9; do $G node $f.mjs chromium --build=$1 > $L/$f-$1-chromium.txt 2>&1; done
echo done > $L/r4last-$1.done
