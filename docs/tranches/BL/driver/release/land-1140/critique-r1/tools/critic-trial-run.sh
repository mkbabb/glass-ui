#!/usr/bin/env bash
# critic-trial-run.sh <engine>: the critic's probes, and the landing's own witnesses for the same
# parts, on the trial fixes (critic-trial.patch).
E=$1; L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; C=$L/critique-r1; R=$C/readings; cd $C/tools || exit 2
node critic-dip.mjs $E --gaps 105,120,180,240 --motions reduce --dist dist-rows-trial > $R/trial-dip-$E.log 2>&1
node critic-player.mjs $E trial > $R/trial-player-$E.log 2>&1
(cd bm5 && node critic-readout.mjs $E trial > $R/trial-readout-$E.log 2>&1; node probe-land.mjs $E --states trial --out ../../readings/trial-bm5-$E.json > $R/trial-bm5-$E.log 2>&1)
node rows-fix.mjs --dist $L/trees/dist-rows-trial --engine $E --label trial-rows --cells dipmoving --out $R > $R/trial-rows-$E.log 2>&1
node bm3-player.mjs $E trial --tag trial-$E > $R/trial-bm3player-$E.log 2>&1
for f in dip player readout bm5; do echo "$f $E green $(grep -c '^GREEN' $R/trial-$f-$E.log) red $(grep -c '^RED' $R/trial-$f-$E.log)"; done
grep -hE " of " $R/trial-rows-$E.log $R/trial-bm3player-$E.log | cut -c1-160
