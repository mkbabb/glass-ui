#!/bin/bash
# seq3.sh: row 82's witnesses on trees/iso82 (the base with ssr, nonmodal-focus, 83 and O-100,
# without 82), so that 82's red is read apart from O-100's anchoring loop, which also moves the
# base's title at 1440. Runs after seq2.sh, one run at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
until grep -q "^== done2" $L/readings/r2/seq2.log; do sleep 10; done
for p in webkit-desktop webkit-phone chromium-desktop chromium-phone; do
  echo "== iso82 $p $(date +%H:%M:%S)"
  $L/tools/r2/run.sh iso82 $p 5755 iso82-$p "two-line · a|title glide ·|reduce ·" | grep -E "passed|failed|exit [0-9]|REFUSED|refused" | tail -4
done
echo "== done3 $(date +%H:%M:%S)"
