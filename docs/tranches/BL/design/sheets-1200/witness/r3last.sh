#!/bin/bash
# r3last.sh: after r3all.sh, the cure's round3 whole again, the start sheet's cells on the other builds, and the critic's own cells.
cd "$(dirname "$0")"; G="$HOME/.claude/guard/guarded --timeout 45 --"; L=../readings
while [ ! -f $L/r3all.done ]; do sleep 5; done
$G node round3.mjs chromium --build=r4 > $L/round3-r4-chromium.txt 2>&1
$G bash -c 'for b in ahead3 layers3; do node round3.mjs chromium --build=$b "--only=rail · start"; done' > $L/round3-start-chromium.txt 2>&1
for n in 3 4 5 6; do $G node k-attack$n.mjs chromium --build=r4 > $L/k-attack$n-r4-chromium.txt 2>&1; done
echo done > $L/r3last.done
