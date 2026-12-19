#!/bin/bash
# run.sh <chromium|webkit>: the resumed critic's readings on the head (round 1, 2026-12-19), one
# engine, one probe at a time, each probe one browser closed in finally. Chromium: the three
# edges (the double press, the reduced fade off the page, the readout in a narrow card). WebKit
# adds BM-5's boxless cells (lane and head) and BM-6's veil seat (cure and fix). Run under the
# guard (WebKit with --exclusive webkit).
set -uo pipefail
E=$1
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
R1=$L/critique-r1/r1b; R=$R1/readings
cd "$R1/tools" || exit 2
node critic-dip.mjs "$E" --gaps 120,180,240 --motions reduce > "$R/dip-head-$E.log" 2>&1 || echo "dip rc=$?"
node critic-player.mjs "$E" head > "$R/player-head-$E.log" 2>&1 || echo "player head rc=$?"
node critic-player.mjs "$E" bm3-red > "$R/player-bm3red-$E.log" 2>&1 || echo "player bm3-red rc=$?"
cd "$R1/tools/bm5" || exit 2
node critic-readout.mjs "$E" head > "$R/readout-head-$E.log" 2>&1 || echo "readout rc=$?"
for f in dip-head player-head player-bm3red readout-head; do
  echo "$f $E green $(grep -c '^GREEN' "$R/$f-$E.log") red $(grep -c '^RED' "$R/$f-$E.log")"
done
if [ "$E" = webkit ]; then
  cd "$L/critique-r1/tools/bm5" || exit 2
  node probe-land.mjs webkit --states lane,head --cells boxless --out ../../r1b/readings/bm5-boxless-webkit.json > "$R/bm5-boxless-webkit.log" 2>&1 || echo "boxless rc=$?"
  for s in lane head; do echo "bm5 boxless webkit $s green $(grep -c "^GREEN boxless webkit $s" "$R/bm5-boxless-webkit.log") red $(grep -c "^RED   boxless webkit $s" "$R/bm5-boxless-webkit.log")"; done
  "$R1/tools/bm6-run.sh" bm6-cure webkit bm6-red tests/components/presentations/critic-r3.browser.test.ts -t 'A: '
  "$R1/tools/bm6-run.sh" bm6-fix webkit bm6-green tests/components/presentations/critic-r3.browser.test.ts tests/components/presentations/veil.browser.test.ts -t "A: |the window's height"
fi
echo done
