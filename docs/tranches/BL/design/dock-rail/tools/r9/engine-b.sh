#!/usr/bin/env bash
# engine-b.sh <chromium>: round 9's second Chromium read, run under guarded after the first pair: the
# busy-page reopen (probe-burn.mjs, round 8's), which the WebKit run took at its end.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r9; R=$L/readings/r9; E="$1"
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run burn50 RJ_FROM=0.3 RJ_TO=1 RJ_REFOLD=2 RJ_BURN=50 REPS=3 node probe-burn.mjs "$E" "$R/$E-burn50.json" rjump b9-r8,b9-cure
echo "$(date +%T) $E done"
