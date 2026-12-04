#!/usr/bin/env bash
# engine.sh <chromium|webkit>: round 8's browser reads for one engine, one probe (one browser) at a
# time, each closing its browser in finally, to readings/r8/. Run it under guarded (WebKit with
# --exclusive webkit). The trees: b8-cure (this round), b8-a (control A: the held times handed on
# the page's clock), b8-r7 (round 7's cure on b3939cbb8), b8-base (b3939cbb8).
#   the B1 cells: a ring at 30 % jumps to the end in the scroll that folds the dock, under Reduce
#   Motion, and the dock opens again n frames into the fold (RJ_REFOLD=n; 1 is the fold's own
#   frame); the critic's ring (0.6 to 0.5) and dark at n = 2; the release at n = 2.
#   regressions, on the cure: rjump without a reopen (0.6 to 0.5, 0.3 to the end), the fold with a
#   reopen two frames in, the fold and keyframes' shape.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r8
R=$L/readings/r8
E="$1"
for t in b8-cure b8-a b8-r7 b8-base; do [ -f "$L/trees/$t/slim-dist-r6/index.html" ] || { echo "no build: $t"; exit 3; }; done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
LOW="RJ_FROM=0.3 RJ_TO=1"
run refold2      $LOW RJ_REFOLD=2 REPS=4 node probe.mjs "$E" "$R/$E-refold2.json" rjump b8-r7,b8-a,b8-cure
run refold3      $LOW RJ_REFOLD=3 REPS=4 node probe.mjs "$E" "$R/$E-refold3.json" rjump b8-r7,b8-a,b8-cure
run refold1      $LOW RJ_REFOLD=1 REPS=2 node probe.mjs "$E" "$R/$E-refold1.json" rjump b8-cure
run refold5      $LOW RJ_REFOLD=5 REPS=2 node probe.mjs "$E" "$R/$E-refold5.json" rjump b8-cure
run refold2-ring RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-refold2-ring.json" rjump b8-cure
run refold2-dark SCHEME=dark $LOW RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-refold2-dark.json" rjump b8-cure
run refold2-base $LOW RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-refold2-base.json" rjump b8-base
run rjump        REPS=2 node probe.mjs "$E" "$R/$E-rjump.json" rjump b8-cure
run rjump-low    $LOW REPS=2 node probe.mjs "$E" "$R/$E-rjump-low.json" rjump b8-cure
run fold-refold  REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-fold-refold.json" fold b8-cure
run fold-kfade   REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade b8-cure
echo "$(date +%T) $E done"
