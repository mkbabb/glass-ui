#!/bin/bash
# run-engine.sh <chromium|webkit>: this critic's reading of the three edges on the head (and the
# player on BM-3's cure beside it), one engine, one probe at a time; each probe opens one browser
# and closes it in finally.
set -euo pipefail
E=$1
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
S=$L/critique-r1/second
R=$S/readings
cd "$S/tools"
node critic-dip.mjs "$E" --gaps 120,180,240 --motions reduce > "$R/dip-head-$E.log" 2>&1 || echo "dip rc=$?"
node critic-player.mjs "$E" head > "$R/player-head-$E.log" 2>&1 || echo "player head rc=$?"
node critic-player.mjs "$E" bm3-red > "$R/player-bm3red-$E.log" 2>&1 || echo "player bm3-red rc=$?"
cd "$S/tools/bm5"
node critic-readout.mjs "$E" head > "$R/readout-head-$E.log" 2>&1 || echo "readout rc=$?"
for f in dip-head player-head player-bm3red readout-head; do
  echo "$f $E green $(grep -c '^GREEN' "$R/$f-$E.log" || true) red $(grep -c '^RED' "$R/$f-$E.log" || true)"
done
