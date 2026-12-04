#!/usr/bin/env bash
# engine.sh <chromium|webkit> <A|B>: the round-8 critic's browser reads for one engine, one browser at a
# time (each probe launches one and closes it in finally), each to readings/critic-r8/. Run it under
# guarded (WebKit with --exclusive webkit). Trees: cr8-base (b3939cbb8), cr8-r7 (round 7's
# cure.patch on it), cr8-cure (round 8's cure.patch on it).
#   rj8: a ring at 30 % jumps to the end in the scroll that folds the dock, Reduce Motion, and the
#   dock is opened again n frames in (RJ_REFOLD); then the same with a close again two frames after
#   the reopen (RJ_REREFOLD=2), and with a second jump back to 30 % 30 ms after the fold
#   (RJ_JUMP2=30) before a reopen four frames in; dark at n = 2.
#   rj8-site (probe-p.mjs): a site's own animations in the trailing persistent seat, one paused by
#   the page and one running 600 ms, through a reopen two frames in, and on the cure with no reopen.
#   regressions on the cure: the fold with a reopen two frames in, the fold, keyframes' shape.
#   B: (probe-j.mjs) a second jump back to 30 % two frames after the fold, then the reopen four frames
#   in; GM-5 on the seat's round-4 rim page: the jump cells and the streams, release and cure.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r8
R=$L/readings/critic-r8
E="$1"; P="${2:-A}"
for f in cr8-base/slim-dist-r6 cr8-r7/slim-dist-r6 cr8-cure/slim-dist-r6 cr8-base/slim-dist cr8-cure/slim-dist; do
    [ -f "$L/trees/$f/index.html" ] || { echo "no build: $f"; exit 3; }
done
cd "$C" || exit 1
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
if [ "$P" = A ]; then
run rj8-refold2        RJ_REFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 cr8-base,cr8-r7,cr8-cure
run rj8-refold3        RJ_REFOLD=3 REPS=3 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 cr8-r7,cr8-cure
run rj8-reclose        RJ_REFOLD=2 RJ_REREFOLD=2 REPS=3 node probe.mjs "$E" "$R/$E-rj8-reclose.json" rj8 cr8-r7,cr8-cure
run rj8-jump2          RJ_REFOLD=4 RJ_JUMP2=30 REPS=3 node probe.mjs "$E" "$R/$E-rj8-jump2.json" rj8 cr8-r7,cr8-cure
run rj8-dark           SCHEME=dark RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-dark.json" rj8 cr8-cure
run rj8-site           RJ_REFOLD=2 RJ_PAUSED=1 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 cr8-r7,cr8-cure
run rj8-site-noreopen  RJ_PAUSED=1 REPS=1 node probe-p.mjs "$E" "$R/$E-rj8-site-noreopen.json" rj8 cr8-cure
run fold-refold        REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-fold-refold.json" fold cr8-cure
run fold-kfade         REPS=2 node probe.mjs "$E" "$R/$E-fold-kfade.json" fold,kfade cr8-cure
else
run rj8-jump2f        RJ_REFOLD=4 RJ_JUMP2F=2 REPS=3 node probe-j.mjs "$E" "$R/$E-rj8-jump2f.json" rj8 cr8-r7,cr8-cure
run rim-cure           ONLY=jw16,jw50,jw110,jw150,jj,jn REPEAT=2 RIM_RM=motion node probe-r4.mjs "$E" "$R/$E-rim-cure.json" rim cr8-cure
run rim-cure-reduce    ONLY=jw16,jw50,jj REPEAT=1 RIM_RM=reduce node probe-r4.mjs "$E" "$R/$E-rim-cure-reduce.json" rim cr8-cure
run rim-streams        ONLY=notches,flick RIM_RM=motion node probe-r4.mjs "$E" "$R/$E-rim-streams.json" rim cr8-base,cr8-cure
fi
echo "$(date +%T) $E $P done"
