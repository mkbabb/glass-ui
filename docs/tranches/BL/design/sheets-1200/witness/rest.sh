#!/bin/bash
# rest.sh: row 0's cells and the overlay contract on the cure, in Chromium, one browser at a time.
cd "$(dirname "$0")/../witness-overlay"; L=../readings; G="$HOME/.claude/guard/guarded --timeout 25 --"
for b in tree0:row0-tree-cure tree12:over12-tree treebase:row0-tree-base; do $G node tree.mjs chromium --build=${b%%:*} > $L/${b##*:}-chromium.txt 2>&1; done
./run.sh over12 chromium > $L/over12-contract-chromium.txt 2>&1
