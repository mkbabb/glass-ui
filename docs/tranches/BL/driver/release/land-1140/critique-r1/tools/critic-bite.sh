#!/usr/bin/env bash
# critic-bite.sh <engine>: the landing's own witnesses for fixes 1 to 6, on the cures and the head.
E=$1; L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; C=$L/critique-r1; R=$C/readings; cd $C/tools || exit 2
node rows-fix.mjs --dist $L/trees/dist-rows-red --engine $E --label bite-rows-red --out $R > $R/bite-rows-$E.log 2>&1
node rows-fix.mjs --dist $L/trees/dist-rows-head --engine $E --label bite-rows-head --out $R >> $R/bite-rows-$E.log 2>&1
node bm3-player.mjs $E bm3-red,head --tag bite-$E > $R/bite-player-$E.log 2>&1
(cd bm5 && node probe-land.mjs $E --states lane,head --out ../../readings/bite-bm5-$E.json > $R/bite-bm5-$E.log 2>&1)
grep -hE " of " $R/bite-rows-$E.log $R/bite-player-$E.log | cut -c1-200
for s in lane head; do for c in ends narrow boxless; do echo "bm5 $E $s $c green $(grep -c "^GREEN $c $E $s" $R/bite-bm5-$E.log) red $(grep -c "^RED   $c $E $s" $R/bite-bm5-$E.log)"; done; done
