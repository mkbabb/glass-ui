#!/bin/bash
# seq.sh: every cell but the read candidate probes, on the round 2 cure and the base, one run at
# a time, WebKit first (its lock is contended).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/tools/r2
export GREPV="probe · floor in a|probe · the candidate floor"
for p in webkit-phone webkit-desktop chromium-phone chromium-desktop; do
  for t in r2 base; do
    port=$([ $t = base ] && echo 5751 || echo 5753)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/run.sh $t $p $port $t-$p | grep -E "passed|failed|flaky|exit [0-9]|REFUSED|refused" | tail -4
  done
done
echo "== done $(date +%H:%M:%S)"
