#!/bin/bash
# seq2.sh <grep> <suffix>: the named cells on the base and the cure, each project, one at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
for p in webkit-phone chromium-phone webkit-desktop chromium-desktop; do
  for t in base work; do
    port=$([ $t = base ] && echo 5731 || echo 5732)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/tools/run.sh $t $p $port r1-$2-$t-$p "$1"
  done
done
echo "== done $(date +%H:%M:%S)"
