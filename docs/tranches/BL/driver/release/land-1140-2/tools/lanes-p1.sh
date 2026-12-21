#!/usr/bin/env bash
# lanes-p1.sh <chromium|webkit> [steps]: part 1's lanes' own witnesses on part 2's head
# (part 1's tools/head-lanes.sh, for this folder), inside one guarded run the caller makes
# (WebKit under --exclusive webkit). Steps: rows (the carousel rows' witness, witness3 and
# rows-fix), bm3 (BM-3's cells; the sweep in Chromium), bm3player (BM-3's two player fixes),
# exits (the exits gate's part 4, phone and desktop). Readings in readings/p1/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
R=$L/readings/p1; E="$1"; shift; mkdir -p "$R" "$L/readings/rows-head"
[ $# = 0 ] && set -- rows bm3 bm3player exits
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$R/summary-$E.txt"; }
cd "$L" || exit 2
for step in "$@"; do case $step in
rows)
  three=thumb,thumb2,swap2,sizes; [ "$E" = chromium ] && three=$three,reverse
  bash -c "node tools/rows/witness.mjs --dist trees/dist-rows-head --engine $E --label head --cells dip,moving,lift,card,format,toggle,select,coarse,swap,glyph; node tools/rows/witness3.mjs --dist trees/dist-rows-head --engine $E --label head-2f --cells $three; node tools/rows-fix.mjs --dist trees/dist-rows-head --engine $E --label rows-head-fix --out $R" > $R/rows-$E.log 2>&1
  say "rows rc=$?: $(grep -E ' of ' $R/rows-$E.log | tr '\n' ' ')" ;;
bm3)
  cells=tokens,entrance,running,canvas,cast,origin,player,cold,reduced; [ "$E" = chromium ] && cells=$cells,sweep
  env CELLS=$cells node tools/bm3/witness.mjs $E cure $R/bm3-$E.json > $R/bm3-$E.log 2>&1
  say "bm3 rc=$?: $(tail -2 $R/bm3-$E.log | tr '\n' ' ')" ;;
bm3player)
  node tools/bm3-player.mjs $E head --tag $E-head > $R/bm3player-$E.log 2>&1
  say "bm3player rc=$?: $(grep -E ' of ' $R/bm3player-$E.log | tr '\n' ' ')" ;;
exits)
  ps="webkit-phone webkit-desktop"; [ "$E" = chromium ] && ps="chromium-phone chromium-desktop"
  "$L/tools/exits/part4.sh" $ps > $R/exits-$E.log 2>&1; say "exits4 rc=$?: $(tail -2 $R/exits-$E.log | tr '\n' ' ')" ;;
*) say "no step $step" ;;
esac; done
