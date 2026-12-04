#!/usr/bin/env bash
# engine-b.sh <chromium|webkit>: round 8's second reads, run under guarded (WebKit with --exclusive webkit).
#   burn: the reopen two frames into the fold, with 50 ms of script in the reopen's own task (a busy
#         page), so the frame after the reopen comes 50 ms or more later: round 7's cure, control A and
#         the cure (tools/r8/probe-burn.mjs).
#   dark (WebKit only): the reopen in dark again, as the first run's dark cell lost its post read
#         (the probe's file was being edited when that cell's process loaded it; ROOT, Deviations).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r8; R=$L/readings/r8; E="$1"
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
LOW="RJ_FROM=0.3 RJ_TO=1"
run burn50 $LOW RJ_REFOLD=2 RJ_BURN=50 REPS=3 node probe-burn.mjs "$E" "$R/$E-burn50.json" rjump b8-r7,b8-a,b8-cure
[ "$E" = webkit ] && run refold2-dark-b SCHEME=dark $LOW RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-refold2-dark-b.json" rjump b8-cure
echo "$(date +%T) $E done"
