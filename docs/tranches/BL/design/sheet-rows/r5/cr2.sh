#!/usr/bin/env bash
# cr2.sh: the second chromium-phone turn of the exits gate's sheet cells (this cut first, then
# the head), then the critic's refuse, rev, flip and holdesc groups on round 4's cut and this one.
#   guarded --timeout 40 -- bash r5/cr2.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
bash "$R5/gate.sh" chromium-phone c2 mb6o rel
bash "$R5/run.sh" chromium 7883 c-ref refuse,rev,flip,holdesc mbo,mb6o
