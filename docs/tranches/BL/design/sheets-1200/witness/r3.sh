#!/bin/bash
# r3.sh: round 3's Chromium runs on the cure and the base, one browser at a time.
cd "$(dirname "$0")"; G="$HOME/.claude/guard/guarded --timeout 45 --"; L=../readings; b=${1:-r3}
for f in round2 sheet; do $G node $f.mjs chromium --build=$b > $L/$f-$b-chromium.txt 2>&1; done
$G node round3.mjs chromium --build=$b > $L/round3-$b-chromium.txt 2>&1
