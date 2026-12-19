#!/usr/bin/env bash
# critic-webkit1.sh <engine>: the critic's probes on the head in one engine.
E=$1; C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/critique-r1; cd $C/tools || exit 2
node critic-dip.mjs $E --gaps 120,180,240 --motions reduce > $C/readings/dip-$E.log 2>&1
node critic-player.mjs $E head > $C/readings/player-$E.log 2>&1
(cd bm5 && node critic-readout.mjs $E head > $C/readings/readout-$E.log 2>&1; node probe.mjs $E --states head --cells masks,cover,scroll,ringcut,padded --out ../../readings/bm5-unread-$E.json > $C/readings/bm5-unread-$E.log 2>&1)
for f in dip player readout bm5-unread; do echo "$f $E green $(grep -c '^GREEN' $C/readings/$f-$E.log) red $(grep -c '^RED' $C/readings/$f-$E.log)"; done
