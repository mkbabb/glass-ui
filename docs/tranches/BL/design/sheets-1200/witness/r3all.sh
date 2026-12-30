#!/bin/bash
# r3all.sh: round 3's Chromium readings: the cure, the base, the stack of lanes ahead, paths-1200's cascade, and row 0's cells on the whole lane.
cd "$(dirname "$0")"; G="$HOME/.claude/guard/guarded --timeout 45 --"; L=../readings
$G node round3.mjs chromium --build=r4 > $L/round3-r4-chromium.txt 2>&1
for f in round2 sheet round3; do $G node $f.mjs chromium --build=ahead3 > $L/$f-ahead3-chromium.txt 2>&1; done
$G node round3.mjs chromium --build=base1 > $L/round3-base1-chromium.txt 2>&1
bash layers.sh > $L/layers3.txt 2>&1 && ./build.sh layers3 layers >> $L/layers3.txt 2>&1
for f in round3 round2 sheet; do $G node $f.mjs chromium --build=layers3 > $L/$f-layers3-chromium.txt 2>&1; done
cd ../witness-overlay
$G node tree.mjs chromium --build=tree12 > $L/over12-tree-chromium.txt 2>&1
./run.sh over12 chromium > $L/over12-contract-chromium.txt 2>&1
echo done > $L/r3all.done
