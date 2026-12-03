#!/usr/bin/env bash
# engine.sh <chromium|webkit>: the round-6 critic's browser reads for one engine, one browser at a
# time, each to readings/critic-r6/<engine>-*.json. Run it under guarded (WebKit with
# --exclusive webkit). Waits up to 10 min for the witness builds first.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r6
R=$L/readings/critic-r6
E="$1"
for i in $(seq 1 60); do
    [ -f "$L/trees/cr6-cure/slim-dist-r6/index.html" ] && [ -f "$L/trees/cr6-base/slim-dist-r6/index.html" ] && [ -f "$L/trees/cr6-cure/slim-dist-c/index.html" ] && break
    sleep 10
done
[ -f "$L/trees/cr6-cure/slim-dist-r6/index.html" ] || { echo "no build"; exit 3; }
cd "$C" || exit 1
# One browser at a time for this seat: each probe takes the seat's mutex (a directory made
# atomically), so the two engines' chains interleave probe by probe.
M=$C/.seat-mutex
run() { local out="$1"; shift; until mkdir "$M" 2>/dev/null; do sleep 2; done; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; rmdir "$M"; }
run fold        REPS=8 node probe.mjs "$E" "$R/$E-fold.json" fold cr6-cure
run fold-busy   BUSY=1 REPS=8 node probe.mjs "$E" "$R/$E-fold-busy.json" fold cr6-cure
run fold-long   LONG=80 REPS=6 node probe.mjs "$E" "$R/$E-fold-long.json" fold cr6-cure
run fold-long0  LONG0=150 REPS=6 node probe.mjs "$E" "$R/$E-fold-long0.json" fold cr6-cure
run fold-refold REFOLD=2 REPS=6 node probe.mjs "$E" "$R/$E-fold-refold.json" fold cr6-cure
run fold-refold-busy BUSY=1 REFOLD=2 REPS=4 node probe.mjs "$E" "$R/$E-fold-refold-busy.json" fold cr6-cure
run fold-base   REPS=2 node probe.mjs "$E" "$R/$E-fold-base.json" fold cr6-base
run kfade       REPS=4 node probe.mjs "$E" "$R/$E-kfade.json" kfade cr6-cure
run cells-c     bash -c "cd $L/tools/r4 && node probe-c.mjs $E $R/$E-c.json kfocus,focus,veil,run cr6-cure"
run rimx        RIMX=jump,jj1,half node probe.mjs "$E" "$R/$E-rimx.json" rimx cr6-cure
run rim-c       bash -c "cd $L/tools/r4 && node probe-c.mjs $E $R/$E-rim.json rim cr6-cure"
echo "$(date +%T) $E done"
