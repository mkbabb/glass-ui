#!/usr/bin/env bash
# engine2.sh <chromium|webkit> (the round-10 critic): the page's seek and restart again with an animation
# that has run 800 ms before the jump (3000 ms long), so what the fade takes it back to is far from the
# page's 0. Painted read (probe-x.mjs), cr10-base, cr10-r9, cr10-cure, 2 reads each.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r10
E="$1"
ALL=cr10-base,cr10-r9,cr10-cure
cd "$L/tools/critic-r10" || exit 1
for m in seek restart rev; do
  echo "$(date +%T) $E x-$m-lead"
  RJ_SITE=$m RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-x.mjs "$E" "$R/$E-x-$m-lead.json" rj8 $ALL; echo "rc=$?"
done
echo "$(date +%T) $E done"
