#!/usr/bin/env bash
# wk4.sh: one WebKit run of the critic's refuse, rev, flip and holdesc groups on round 4's cut
# and this one.
#   guarded --exclusive webkit --timeout 30 -- bash r5/wk4.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
bash "$R5/run.sh" webkit 7895 w-ref refuse,rev,flip,holdesc mbo,mb6o
