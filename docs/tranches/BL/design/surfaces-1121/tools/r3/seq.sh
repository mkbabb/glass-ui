#!/bin/bash
# seq.sh: round 3's cells on the cure (r3) and the base (base3), one run at a time, WebKit
# first (its lock is contended).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/tools/r3
for p in webkit-phone webkit-desktop chromium-phone chromium-desktop; do
  for t in r3 base3; do
    port=$([ $t = base3 ] && echo 5761 || echo 5763)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/run.sh $t $p $port $t-$p | grep -E "passed|failed|flaky|exit [0-9]|REFUSED|refused" | tail -4
  done
done
echo "== done $(date +%H:%M:%S)"
