#!/bin/bash
# seq2.sh: after seq.sh, the WebKit runs of the cells added during it (the opaque tier, the
# two-line criterion, the print read on the base), then checks.sh on the cure. One run at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
until grep -q "^== done" $L/readings/r2/seq.log; do sleep 10; done
for spec in "r2 webkit-desktop" "r2 webkit-phone" "base webkit-phone" "base webkit-desktop" "r2 chromium-phone" "base chromium-phone" "r2 chromium-desktop" "base chromium-desktop"; do
  set -- $spec
  port=$([ $1 = base ] && echo 5751 || echo 5753)
  echo "== $1 $2 extra $(date +%H:%M:%S)"
  $L/tools/r2/run.sh $1 $2 $port $1-$2-extra "tier ·|two-line · a|print read|reduce ·" | grep -E "passed|failed|exit [0-9]|REFUSED|refused" | tail -4
done
echo "== checks $(date +%H:%M:%S)"
~/.claude/guard/guarded --timeout 40 -- bash $L/tools/r2/checks.sh 2>&1 | grep -v WARNING
echo "== done2 $(date +%H:%M:%S)"
