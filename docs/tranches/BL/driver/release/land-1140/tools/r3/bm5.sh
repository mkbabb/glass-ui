#!/usr/bin/env bash
# bm5.sh <chromium|chromium-old|webkit|firefox>: round 3's BM-5 readings in one engine, inside one
# guarded run (WebKit under --exclusive webkit). Where the engine is chromium or webkit: the cut
# slider's witness (readout.mjs) on the head (trees/harness-head, 330fe1b00) and on the cure
# (trees/harness-land), the short readout and the row cases on both. Then BM-5's own cells on
# the cure: round 4 (probe4.mjs), the landing's cells (probe-land.mjs), and rounds 1 to 3
# (probe.mjs, chromium and webkit). Logs and a summary in readings/r3/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
E="$1"; R=$L/readings/r3; S=$R/bm5-summary-$E.txt
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$S"; }
count() { echo "green $(grep -c '^GREEN' "$1") red $(grep -c '^RED' "$1")"; }
cd "$L/tools/r3" || exit 2
case $E in chromium|webkit) st=head,land ;; *) st=land ;; esac
node readout.mjs "$E" "$st" > "$R/readout-$E.log" 2>&1; rc=$?
for s in ${st//,/ }; do say "readout $s rc=$rc: $(for fx in slidercut slidercut-left scrollcut cards cutcard cellpad; do echo -n "$fx $(grep -cE "^GREEN $E $s (light|dark) [0-9]+ $fx @" "$R/readout-$E.log")/$(grep -cE "^[A-Z]+ +$E $s (light|dark) [0-9]+ $fx @" "$R/readout-$E.log") "; done)"; done
node readout.mjs "$E" "$st" short > "$R/readout-short-$E.log" 2>&1; rc=$?
for s in ${st//,/ }; do say "short $s rc=$rc: $(grep -cE "^GREEN $E $s " "$R/readout-short-$E.log")/$(grep -cE "^[A-Z]+ +$E $s " "$R/readout-short-$E.log")"; done
node readout.mjs "$E" "$st" rows > "$R/readout-rows-$E.log" 2>&1; rc=$?
for s in ${st//,/ }; do say "rows $s rc=$rc: $(grep -cE "^GREEN $E $s " "$R/readout-rows-$E.log")/$(grep -cE "^[A-Z]+ +$E $s " "$R/readout-rows-$E.log")"; done
cd "$L/tools/bm5" || exit 2
node probe4.mjs "$E" --states land --out ../../readings/r3/head-bm5-r4-$E.json > "$R/head-bm5-r4-$E.log" 2>&1
say "bm5 round 4 rc=$?: $(count "$R/head-bm5-r4-$E.log")"
node probe-land.mjs "$E" --states land --out ../../readings/r3/head-bm5-land-$E.json > "$R/head-bm5-land-$E.log" 2>&1
say "bm5 landing cells rc=$?: $(count "$R/head-bm5-land-$E.log")"
case $E in chromium|webkit)
  node probe.mjs "$E" --states land --out ../../readings/r3/head-bm5-r3-$E.json > "$R/head-bm5-r3-$E.log" 2>&1
  say "bm5 rounds 1 to 3 rc=$?: $(count "$R/head-bm5-r3-$E.log")" ;;
esac
