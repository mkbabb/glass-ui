#!/bin/bash
# ch4.sh <both|r4|no> <builds>: build the page, then the painted controls and glass's own, in Chromium; once r4 stands, one WebKit hold is queued
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
G=~/.claude/guard/guarded; R=../readings; rm -f $R/ch4.log
[ "$1" = no ] || { $G --timeout 10 -- bash r4-build.sh $1 > $R/r4-build.log 2>&1; echo "build $? $(date +%T)" >> $R/ch4.log; }
[ -z "$WK" ] || { nohup $G --exclusive webkit --timeout 13 -- bash $WK > $R/wk.out 2>&1 & }
for b in ${2:-r4}; do for part in sites page,card,grey; do ONLY=$part TAG=-${part%%,*} $G --timeout 14 -- node masks.mjs $b > $R/masks-$b-${part%%,*}-chromium.log 2>&1; echo "$b $part $? $(date +%T)" >> $R/ch4.log; done; done
echo done >> $R/ch4.log
