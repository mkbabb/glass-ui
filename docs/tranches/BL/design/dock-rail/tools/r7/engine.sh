#!/usr/bin/env bash
# engine.sh <chromium|webkit> <A|B>: round 7's browser reads for one engine, one browser at a
# time, each to readings/r7/<engine>-*.json. Run it under guarded (WebKit with --exclusive
# webkit). Part A: GM-5's jump cells (B2) on the cure, and in WebKit on round 6's rows for the
# cause; the rim's copy in a fold (B1) from the critic's ring and from a ring at 30 %; the fold,
# a reopen two frames in (S3), one long frame, keyframes' shape; the rim's named cases; the
# port's jump cells on atlas's line. Part B: the chevron, the rail, the seat cells, the rim's
# streams on the critic's round-3 page.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/r7
R=$L/readings/r7
E="$1"; P="$2"
for f in b7-cure/slim-dist-r6 b7-cure/slim-dist b7-cure/slim-dist-c b7-r6/slim-dist-r6 b7-r6/slim-dist b7-base/slim-dist-r6 b7-o29/slim-dist; do
    [ -f "$L/trees/$f/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
if [ "$P" = A ]; then
    if [ "$E" = webkit ]; then
        run rim-cure   REPEAT=3 node probe-r4.mjs "$E" "$R/$E-rim-cure.json" rim b7-cure
        run rim-r6     REPEAT=2 ONLY=jw16,jw50,jw110,jw150,jj node probe-r4.mjs "$E" "$R/$E-rim-r6.json" rim b7-r6
    else
        run rim-cure   node probe-r4.mjs "$E" "$R/$E-rim-cure.json" rim b7-cure
    fi
    run rjump        REPS=3 node probe.mjs "$E" "$R/$E-rjump.json" rjump b7-r6,b7-cure
    run rjump-low    RJ_FROM=0.3 RJ_TO=1 REPS=3 node probe.mjs "$E" "$R/$E-rjump-low.json" rjump b7-base,b7-r6,b7-cure
    run fold         REPS=4 node probe.mjs "$E" "$R/$E-fold.json" fold b7-cure
    run fold-refold  REFOLD=2 REPS=4 node probe.mjs "$E" "$R/$E-fold-refold.json" fold b7-r6,b7-cure
    run fold-long    LONG=80 REPS=3 node probe.mjs "$E" "$R/$E-fold-long.json" fold b7-cure
    run kfade        REPS=2 node probe.mjs "$E" "$R/$E-kfade.json" kfade b7-cure
    run rimx         RIMX=jump,jj1,half,raf node probe.mjs "$E" "$R/$E-rimx.json" rimx b7-cure
    if [ "$E" = webkit ]; then
        run rim-o29  REPEAT=2 node probe-r4.mjs "$E" "$R/$E-rim-o29.json" rim b7-o29
    else
        run rim-o29  node probe-r4.mjs "$E" "$R/$E-rim-o29.json" rim b7-o29
    fi
else
    run chev       node probe.mjs "$E" "$R/$E-chev.json" chev b7-base,b7-cure
    run rail       ONLY=rail-direct,rail-group node probe-r4.mjs "$E" "$R/$E-rail.json" dock b7-cure
    run cells-c    bash -c "cd $L/tools/r4 && node probe-c.mjs $E $R/$E-c.json kfocus,focus,veil,run b7-cure"
    run rim-c      bash -c "cd $L/tools/r4 && node probe-c.mjs $E $R/$E-rim-c.json rim b7-cure"
fi
echo "$(date +%T) $E $P done"
