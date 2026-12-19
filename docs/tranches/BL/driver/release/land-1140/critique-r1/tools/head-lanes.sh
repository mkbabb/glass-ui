#!/usr/bin/env bash
# head-lanes.sh <chromium|webkit> [steps]: each lane's own witnesses on the head, one guarded
# run per step (WebKit under --exclusive webkit), each one browser per film, a context per
# cell. Steps: rows bm3 bm3player bm13 bm5 bm5r3 bm6 exits, origin (BM-3's origin cells alone)
# and browser (test:browser in Chromium: the files the bm6 step does not run; the two steps
# together are the whole suite).
# Readings in readings/head-*. One heavy run of this seat at a time (seat.sh).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
G=/Users/mkbabb/.claude/guard/guarded; R=$L/critique-r1/readings; S=$L/critique-r1/tools/seat.sh
E="$1"; shift
[ $# = 0 ] && { [ "$E" = chromium ] && set -- rows bm3 bm3player bm13 bm5 bm5r3 bm6 browser exits || set -- rows bm3 bm3player bm13 bm5 bm5r3 bm6 exits; }
run() { # run <minutes> <cmd...>
  local m=$1; shift
  if [ "$E" = webkit ]; then SEAT_FIRST=1 "$G" --exclusive webkit --timeout "$m" -- "$S" "$@"; else "$S" "$G" --timeout "$m" -- "$@"; fi
}
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$R/head-summary-$E.txt"; }
cd "$L" || exit 2
P=tests/components/presentations
for step in "$@"; do case $step in
rows)
  three=thumb,thumb2,swap2,sizes; [ "$E" = chromium ] && three=$three,reverse
  run 45 bash -c "node tools/rows/witness.mjs --dist trees/dist-rows-head --engine $E --label head --cells dip,moving,lift,card,format,toggle,select,coarse,swap,glyph; node tools/rows/witness3.mjs --dist trees/dist-rows-head --engine $E --label head-2f --cells $three; node tools/rows-fix.mjs --dist trees/dist-rows-head --engine $E --label rows-head-fix --out $R" > $R/head-rows-$E.log 2>&1
  say "rows rc=$?: $(grep -E ' of ' $R/head-rows-$E.log | tr '\n' ' ')" ;;
bm3)
  cells=tokens,entrance,running,canvas,cast,origin,player,cold,reduced; [ "$E" = chromium ] && cells=$cells,sweep
  run 60 env CELLS=$cells node tools/bm3/witness.mjs $E cure $R/head-bm3-$E.json > $R/head-bm3-$E.log 2>&1
  say "bm3 rc=$?: $(tail -2 $R/head-bm3-$E.log | tr '\n' ' ')" ;;
origin)
  run 10 env CELLS=origin node tools/bm3/witness.mjs $E cure $R/head-bm3-origin-$E.json > $R/head-bm3-origin-$E.log 2>&1
  say "bm3 origin rc=$?: $(tail -1 $R/head-bm3-origin-$E.log)" ;;
bm3player)
  run 20 node tools/bm3-player.mjs $E head --tag $E-head > $R/head-bm3player-$E.log 2>&1
  say "bm3player rc=$?: $(grep -E ' of ' $R/head-bm3player-$E.log | tr '\n' ' ')" ;;
bm13)
  run 10 node tools/bm13/run-fit.mjs $E > $R/head-bm13-$E.log 2>&1
  say "bm13 rc=$?: $(tail -1 $R/head-bm13-$E.log)" ;;
bm5)
  engines=webkit; [ "$E" = chromium ] && engines="chromium chromium-old firefox"
  for e in $engines; do
    run 30 bash -c "cd $L/critique-r1/tools/bm5 && node probe4.mjs $e --states head --out ../../readings/head-bm5-r4-$e.json && node probe-land.mjs $e --states head --out ../../readings/head-bm5-land-$e.json" > $R/head-bm5-$e.log 2>&1
    say "bm5 $e rc=$?: $(grep -c '^GREEN' $R/head-bm5-$e.log) green, $(grep -c '^RED' $R/head-bm5-$e.log) red"
  done ;;
bm5r3)
  run 45 bash -c "cd $L/critique-r1/tools/bm5 && node probe.mjs $E --states head --out ../../readings/head-bm5-r3-$E.json" > $R/head-bm5-r3-$E.log 2>&1
  say "bm5 rounds 1 to 3 rc=$?: $(grep -c '^GREEN' $R/head-bm5-r3-$E.log) green, $(grep -c '^RED' $R/head-bm5-r3-$E.log) red" ;;
bm6)
  run 45 "$L/critique-r1/tools/bm6-run.sh" land $E head $P/exits.browser.test.ts $P/grow-seed.browser.test.ts $P/dialog-leave.browser.test.ts $P/veil.browser.test.ts $P/chrome-in-panel.browser.test.ts $P/presence.browser.test.ts $P/critic-r3.browser.test.ts tests/components/_shared/shadow-root.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts tests/components/_shared/trigger-press.browser.test.ts > $R/head-bm6-$E.log 2>&1
  say "bm6 rc=$?: $(grep -vE 'WARNING' $R/head-bm6-$E.log | tr '\n' ' ')" ;;
browser)
  run 60 bash -c "cd $L/trees/c-head && node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --no-file-parallelism --exclude '**/presentations/**' --exclude '**/_shared/**' --exclude '**/sheet-flip*'" > $R/head-browser.txt 2>&1
  say "test:browser rc=$?: $(grep -E 'Test Files|Tests ' $R/head-browser.txt | tr '\n' ' ')" ;;
exits)
  ps="webkit-phone webkit-desktop"; [ "$E" = chromium ] && ps="chromium-phone chromium-desktop"
  for p in $ps; do run 40 "$L/critique-r1/tools/exits/part4.sh" $p > $R/head-exits-$p.log 2>&1; say "exits4 $p rc=$?: $(tail -1 $R/head-exits-$p.log)"; done ;;
*) say "no step $step" ;;
esac; done
