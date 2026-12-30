#!/bin/bash
# r4rest.sh: round 4's Chromium readings on the last source: the branch tree first, then this lane's own base, the red builds and row 0.
cd "$(dirname "$0")"; L=../readings; G="$HOME/.claude/guard/guarded --timeout 60 --"
for f in sheet round3 round2 k-attack7 k-attack8 k-attack9; do $G node $f.mjs chromium --build=on12 > $L/$f-on12-chromium.txt 2>&1; done
$G node ../witness-overlay/tree.mjs chromium --build=tree12r > $L/tree12r-tree-chromium.txt 2>&1
$G node ../witness-overlay/contract.mjs chromium --build=over12r > $L/over12r-contract-chromium.txt 2>&1
$G node sheet.mjs chromium --build=r5e > $L/sheet-r5e-chromium.txt 2>&1
for b in r4 base1; do $G node round4.mjs chromium --build=$b > $L/round4-$b-chromium.txt 2>&1; done
echo done > $L/r4rest.done
