#!/usr/bin/env bash
# engine.sh <chromium|webkit> <A|B>: the round-7 critic's browser reads for one engine, one browser
# at a time (each probe launches one and closes it in finally), each to readings/critic-r7/.
# Run it under guarded (WebKit with --exclusive webkit).
#   A: GM-5 on the seat's round-4 rim page: the jump cells on the cure, each read with the lag the
#      ring computes and the glide's time and state per frame (motion allowed 3x, reduce 2x); the
#      streams (twelve notches, the flick) on the release and the cure; atlas's line with the port.
#   B: GM-12 on the round-6 critic's page: rjump (0.6 to 0.5, and 0.3 to the end), rjump with a
#      reopen two and three frames into the fold, the fold with a reopen two frames in, the fold
#      in dark; the rimx cases (rafv, half, jj1, jump) on the release and the cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r7
R=$L/readings/critic-r7
E="$1"; P="$2"
for f in cr7-cure/slim-dist-r6 cr7-base/slim-dist-r6 cr7-cure/slim-dist cr7-base/slim-dist cr7-o29/slim-dist; do
    [ -f "$L/trees/$f/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
JUMPS=jw16,jw50,jw110,jw150,jj,jn
if [ "$P" = A ]; then
    run rim-cure        ONLY=$JUMPS REPEAT=3 RIM_RM=motion node probe-r4.mjs "$E" "$R/$E-rim-cure.json" rim cr7-cure
    run rim-cure-reduce ONLY=$JUMPS REPEAT=2 RIM_RM=reduce node probe-r4.mjs "$E" "$R/$E-rim-cure-reduce.json" rim cr7-cure
    run rim-streams     ONLY=notches,flick RIM_RM=motion node probe-r4.mjs "$E" "$R/$E-rim-streams.json" rim cr7-base,cr7-cure
    run rim-o29         ONLY=notches,flick,$JUMPS RIM_RM=motion node probe-r4.mjs "$E" "$R/$E-rim-o29.json" rim cr7-o29
else
    run rjump           REPS=2 node probe.mjs "$E" "$R/$E-rjump.json" rjump cr7-cure
    run rjump-low       RJ_FROM=0.3 RJ_TO=1 REPS=3 node probe.mjs "$E" "$R/$E-rjump-low.json" rjump cr7-base,cr7-cure
    run rjump-refold2   RJ_FROM=0.3 RJ_TO=1 RJ_REFOLD=2 REPS=4 node probe.mjs "$E" "$R/$E-rjump-refold2.json" rjump cr7-base,cr7-cure
    run rjump-refold3   RJ_FROM=0.3 RJ_TO=1 RJ_REFOLD=3 REPS=2 node probe.mjs "$E" "$R/$E-rjump-refold3.json" rjump cr7-cure
    run rjump-dark      SCHEME=dark RJ_FROM=0.3 RJ_TO=1 REPS=2 node probe.mjs "$E" "$R/$E-rjump-dark.json" rjump cr7-cure
    run fold-refold     REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-fold-refold.json" fold cr7-cure
    run fold-dark       SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold cr7-cure
    run rimx            RIMX=rafv,half,jj1,jump node probe.mjs "$E" "$R/$E-rimx.json" rimx cr7-base,cr7-cure
fi
echo "$(date +%T) $E $P done"
