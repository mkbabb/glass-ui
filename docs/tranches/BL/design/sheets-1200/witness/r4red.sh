#!/bin/bash
# r4red.sh: round 4's cells on round 3's cure (r4c) and on the base (cover), both built with today's page.
cd "$(dirname "$0")"; L=../readings; rm -f $L/r4red.done
for b in r4c cover; do for f in k-attack7 k-attack8 k-attack9 round4; do ~/.claude/guard/guarded --timeout 60 -- node $f.mjs chromium --build=$b > $L/$f-$b-chromium.txt 2>&1; done; done
echo done > $L/r4red.done
