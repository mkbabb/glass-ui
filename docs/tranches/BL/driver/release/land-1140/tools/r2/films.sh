#!/usr/bin/env bash
# films.sh <chromium|webkit>: round 2's witnesses for the three cures, each red on the head the
# critic read (r1head) and green on its cure, in one engine, light and dark, at 1440 and 390,
# with and without Reduce Motion where the cell moves; then the landing's own cells for the same
# fixes on the cures. Run inside one guarded run (WebKit under --exclusive webkit), so the
# WebKit lock is taken once. Each probe opens one browser, a context per cell, and closes both
# and its server in `finally`. Logs and a summary in readings/r2/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
E="$1"; R=$L/readings/r2; S=$R/films-summary-$E.txt
say() { echo "$(date +%H:%M:%S) $*" | tee -a "$S"; }
count() { echo "green $(grep -c '^GREEN' "$1") red $(grep -c '^RED' "$1")"; }
cd "$L/tools/r2" || exit 2
for d in dist-rows-head dist-rows-fix; do
  node dip.mjs "$E" --dist "$d" --gaps 105,120,180,240 > "$R/dip-$d-$E.log" 2>&1
  say "dip $d rc=$?: reduce $(grep -c '^GREEN.* reduce ' "$R/dip-$d-$E.log") green $(grep -c '^RED.* reduce ' "$R/dip-$d-$E.log") red; motion $(grep -c '^GREEN.* motion ' "$R/dip-$d-$E.log") green $(grep -c '^RED.* motion ' "$R/dip-$d-$E.log") red"
done
node "$L/tools/rows-fix.mjs" --dist "$L/trees/dist-rows-fix" --engine "$E" --label "r2-rows-fix" --out "$R" > "$R/rowsfix-fix-$E.log" 2>&1
say "rows-fix cells on fix-dip rc=$?: $(grep -E ' of ' "$R/rowsfix-fix-$E.log" | tr '\n' ' ')"
for p in head fix; do
  node player.mjs "$E" "$p" > "$R/player-$p-$E.log" 2>&1
  say "player $p rc=$?: reduce $(grep -c '^GREEN.* reduce ' "$R/player-$p-$E.log") green $(grep -c '^RED.* reduce ' "$R/player-$p-$E.log") red; motion $(grep -c '^GREEN.* motion ' "$R/player-$p-$E.log") green $(grep -c '^RED.* motion ' "$R/player-$p-$E.log") red"
done
node "$L/tools/bm3-player.mjs" "$E" fix --tag "r2-$E-fix" > "$R/bm3player-fix-$E.log" 2>&1
say "bm3-player B9 B10 on fix-fade rc=$?: $(grep -E ' of ' "$R/bm3player-fix-$E.log" | tr '\n' ' ')"
cd "$L/tools/bm5" || exit 2
node readout.mjs "$E" head,fix > "$R/readout-$E.log" 2>&1
for st in head fix; do say "readout $st rc=$?: $(for fx in cellpad cards cutcard; do echo -n "$fx $(grep -c "^GREEN $E $st .* $fx " "$R/readout-$E.log")/$(grep -c "^[A-Z]* *$E $st .* $fx " "$R/readout-$E.log") "; done)"; done
node probe-land.mjs "$E" --states fix --cells ends,narrow,boxless --out ../../readings/r2/bm5-land-fix-$E.json > "$R/bm5-land-fix-$E.log" 2>&1
say "bm5 landing cells on fix-room rc=$?: $(count "$R/bm5-land-fix-$E.log")"
