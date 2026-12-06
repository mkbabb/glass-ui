#!/bin/bash
# seq.sh: the critic's remaining runs, one at a time: WebKit first (its lock is contended).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/tools/critic-r1
for p in webkit-phone webkit-desktop chromium-desktop; do
  for t in cure base; do
    port=$([ $t = base ] && echo 5741 || echo 5742)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/run.sh critic-$t $p $port $t-$p | grep -vE "^S1 " | tail -30
  done
done
echo "== done $(date +%H:%M:%S)"
