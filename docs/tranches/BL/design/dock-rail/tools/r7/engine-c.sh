#!/usr/bin/env bash
# engine-c.sh <chromium|webkit>: part C, on the cure as cut. After part A, the region copy was
# changed to hold each animation where it stood rather than run it on (part A's reads in WebKit:
# a copy that runs the rim's glide on draws up to 0.37 of a jump in the fold's late frame at
# full strength), and the cure's pages were rebuilt. Read again: the rim's copy from the critic's
# ring and from a ring at 30 %; the fold, a reopen two frames in, one long frame, keyframes'
# shape; the rim's jump cells and its cells under reduced motion (part A lost those in WebKit
# to a page that did not load in 30 s). Run it under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r7
R=$L/readings/r7
E="$1"
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run rjump-c        REPS=3 node probe.mjs "$E" "$R/$E-rjump-c.json" rjump b7-cure
run rjump-low-c    RJ_FROM=0.3 RJ_TO=1 REPS=4 node probe.mjs "$E" "$R/$E-rjump-low-c.json" rjump b7-cure
run fold-c         REPS=4 node probe.mjs "$E" "$R/$E-fold-c.json" fold b7-cure
run fold-refold-c  REFOLD=2 REPS=4 node probe.mjs "$E" "$R/$E-fold-refold-c.json" fold b7-cure
run fold-long-c    LONG=80 REPS=3 node probe.mjs "$E" "$R/$E-fold-long-c.json" fold b7-cure
run kfade-c        REPS=2 node probe.mjs "$E" "$R/$E-kfade-c.json" kfade b7-cure
if [ "$E" = webkit ]; then n=3; else n=1; fi
run rim-reduce     RIM_RM=reduce REPEAT=$n node probe-r4.mjs "$E" "$R/$E-rim-cure-reduce.json" rim b7-cure
echo "$(date +%T) $E C done"
