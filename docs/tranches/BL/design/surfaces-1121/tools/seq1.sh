#!/bin/bash
# seq1.sh: round 1's eight runs, one at a time: the base and the cure, each project.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
for p in webkit-phone chromium-phone webkit-desktop chromium-desktop; do
  for t in base work; do
    port=$([ $t = base ] && echo 5731 || echo 5732)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/tools/run.sh $t $p $port r1-$t-$p
  done
done
echo "== done $(date +%H:%M:%S)"
