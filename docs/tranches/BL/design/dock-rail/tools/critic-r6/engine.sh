#!/usr/bin/env bash
# engine.sh <chromium|webkit> <A|B>: the round-6 critic's browser reads for one engine, one
# browser at a time, each to readings/critic-r6/<engine>-*.json. Run it under guarded (WebKit
# with --exclusive webkit). Part A is GM-12 on this round's change (and, in Chromium, the build of
# the seat's round-4 page for the rail cell); part B the rest.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r6
R=$L/readings/critic-r6
E="$1"; P="$2"
for f in cr6-cure/slim-dist-r6 cr6-base/slim-dist-r6 cr6-cure/slim-dist-c; do
    [ -f "$L/trees/$f/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
if [ "$P" = A ]; then
    run fold        REPS=8 node probe.mjs "$E" "$R/$E-fold.json" fold cr6-cure
    run fold-busy   BUSY=1 REPS=8 node probe.mjs "$E" "$R/$E-fold-busy.json" fold cr6-cure
    run fold-long   LONG=80 REPS=8 node probe.mjs "$E" "$R/$E-fold-long.json" fold cr6-cure
    run rjump       REPS=3 node probe.mjs "$E" "$R/$E-rjump.json" rjump cr6-base,cr6-cure
    run fold-long0  LONG0=150 REPS=6 node probe.mjs "$E" "$R/$E-fold-long0.json" fold cr6-cure
    run fold-refold REFOLD=2 REPS=6 node probe.mjs "$E" "$R/$E-fold-refold.json" fold cr6-cure
    run fold-base   REPS=2 node probe.mjs "$E" "$R/$E-fold-base.json" fold cr6-base
    run kfade       REPS=4 node probe.mjs "$E" "$R/$E-kfade.json" kfade cr6-cure
    # the seat's round-4 page (its rail mount) for part B, built inside this run
    [ "$E" = chromium ] && run build-r4slim bash "$L/tools/r4/build.sh" "$L/trees/cr6-cure" slim
else
    run fold-dark   SCHEME=dark REPS=4 node probe.mjs "$E" "$R/$E-fold-dark.json" fold cr6-cure
    run refold-places REFOLD=2 REPS=4 node probe.mjs "$E" "$R/$E-fold-refold-places.json" fold cr6-cure
    run kfade-dark  SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-kfade-dark.json" kfade cr6-cure
    run chev        node probe.mjs "$E" "$R/$E-chev.json" chev cr6-base,cr6-cure
    run trig        node probe.mjs "$E" "$R/$E-trig.json" trig cr6-base,cr6-cure
    run cells-c     bash -c "cd $L/tools/r4 && node probe-c.mjs $E $R/$E-c.json kfocus,focus,veil,run cr6-cure"
    run rimx        RIMX=jump,jj1,half node probe.mjs "$E" "$R/$E-rimx.json" rimx cr6-base,cr6-cure
    run rim-c       bash -c "cd $L/tools/r4 && node probe-c.mjs $E $R/$E-rim.json rim cr6-cure"
    if [ -f "$L/trees/cr6-cure/slim-dist/index.html" ]; then
        run rail   env ONLY=rail-direct,rail-group node probe-r4.mjs "$E" "$R/$E-rail.json" dock cr6-cure
        run rim-r4 node probe-r4.mjs "$E" "$R/$E-rim-r4.json" rim cr6-cure
    fi
fi
echo "$(date +%T) $E $P done"
