#!/bin/bash
# r4wk.sh <build>: round 4's WebKit cells, each group its own browser and its own short hold of the lock.
cd "$(dirname "$0")"; L=../readings; b=$1; G="$HOME/.claude/guard/guarded --exclusive webkit --timeout 13 --"
i=0; for g in "type ·|keys ·" "into view · smooth" "frost ·" "into view · instant"; do i=$((i+1)); $G node round4.mjs webkit --build=$b "--only=$g" > $L/round4-$b-webkit-$i.txt 2>&1; done
echo done > $L/round4-$b-webkit.done
