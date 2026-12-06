#!/bin/bash
# seq.sh: the lane's round 3 cells and the critic's c3 cells on the cure (critic3-cure) and the
# base (critic3-base), one run at a time, WebKit first (its lock is contended).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/tools/critic-r3
for p in webkit-phone webkit-desktop chromium-phone chromium-desktop; do
  for t in critic3-cure critic3-base; do
    port=$([ $t = critic3-base ] && echo 5791 || echo 5793)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/run.sh $t $p $port $t-$p | tail -4
  done
done
echo "== done $(date +%H:%M:%S)"
