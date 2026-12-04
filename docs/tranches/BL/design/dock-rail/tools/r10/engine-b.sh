#!/usr/bin/env bash
# engine-b.sh <chromium|webkit> (round 10): round 8's busy reopen (probe-burn.mjs: 50 ms of script in
# the reopen's own task, so the frame after the reopen comes late) with the painted read, on round 9's
# row and the cure, to readings/r10/painted/. Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r10/painted; R=$L/readings/r10/painted; E="$1"
cd "$C" || exit 1
echo "$(date +%T) $E burn50"
RJ_FROM=0.3 RJ_TO=1 RJ_REFOLD=2 RJ_BURN=50 REPS=3 node probe-burn.mjs "$E" "$R/$E-burn50.json" rjump b10-r9,b10-cure
echo "rc=$?"
