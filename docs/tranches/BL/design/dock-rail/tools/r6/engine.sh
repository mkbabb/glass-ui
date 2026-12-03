#!/usr/bin/env bash
# engine.sh <chromium|webkit>: round 6's browser reads for one engine, each to
# readings/r6/<engine>-*.json, one browser at a time under this seat's mutex (seat.sh).
# Run it under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r6
R=$L/readings/r6
E="$1"
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
run fold      REPS=10 node probe.mjs "$E" "$R/$E-fold.json" fold b6-cure
run fold-busy BUSY=1 REPS=10 node probe.mjs "$E" "$R/$E-fold-busy.json" fold b6-cure
run fold-long LONG=80 REPS=8 node probe.mjs "$E" "$R/$E-fold-long.json" fold b6-cure
run fold-base REPS=3 node probe.mjs "$E" "$R/$E-fold-base.json" fold b6-base
run kfade     REPS=8 node probe.mjs "$E" "$R/$E-kfade.json" kfade b6-cure
run kfade-base REPS=2 node probe.mjs "$E" "$R/$E-kfade-base.json" kfade b6-base
run chev      REPS=1 node probe.mjs "$E" "$R/$E-chev.json" chev b6-cure
run trig      REPS=1 node probe.mjs "$E" "$R/$E-trig.json" trig b6-base,b6-cure
echo "$(date +%T) $E done"
