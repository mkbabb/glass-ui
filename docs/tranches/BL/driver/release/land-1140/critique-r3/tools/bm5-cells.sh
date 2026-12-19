#!/usr/bin/env bash
# bm5-cells.sh <engine>: BM-5's own cells (the landing's probe4.mjs, probe-land.mjs and, in
# Chromium and WebKit, probe.mjs) on the critic's cure2 page (trees/harness-c3cure2, a link to
# trees/c3-harness-cure2). Logs in critique-r3/readings/. Run under the guard.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140; R=$L/critique-r3/readings; E="$1"
cd "$L/tools/bm5" || exit 2
count() { echo "green $(grep -c '^GREEN' "$1") red $(grep -c '^RED' "$1")"; }
node probe4.mjs "$E" --states c3cure2 --out "$R/bm5-r4-cure2-$E.json" > "$R/bm5-r4-cure2-$E.log" 2>&1; echo "round 4 rc=$?: $(count "$R/bm5-r4-cure2-$E.log")"
node probe-land.mjs "$E" --states c3cure2 --out "$R/bm5-land-cure2-$E.json" > "$R/bm5-land-cure2-$E.log" 2>&1; echo "landing cells rc=$?: $(count "$R/bm5-land-cure2-$E.log")"
node probe.mjs "$E" --states c3cure2 --out "$R/bm5-r3-cure2-$E.json" > "$R/bm5-r3-cure2-$E.log" 2>&1; echo "rounds 1 to 3 rc=$?: $(count "$R/bm5-r3-cure2-$E.log")"
