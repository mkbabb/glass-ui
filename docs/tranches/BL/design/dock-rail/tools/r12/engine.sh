#!/usr/bin/env bash
# engine.sh <chromium|webkit> <painted|frame> <hold|x|rest|css> (round 12): one part of this round's browser
# reads, painted (each frame read after its animation-frame callbacks, style and layout) to
# readings/r12/painted/, or frame (each frame read in an animation-frame callback registered before the
# change) to readings/r12/. Trees: b12-base (release/11.2.0 at b172fbfed), b12-r11 (round 11's GM-12 on
# it), b12-cure (this round's). Reduce Motion; fourier's dock shape (pdock, fold=1); a ring at 30 % jumps
# to the end in the scroll that folds the dock; the dock opened again two frames in unless named. Probes:
# tools/r12/probe-xh.mjs (the round-11 critic's probe-xb.mjs with READ=frame), round 10's painted probes
# (tools/r10/painted) and frame probes (tools/r10), as they stand.
#   hold  a page's 3000 ms animation on the trailing seat, run 800 ms before the jump, no write by the
#         page: reopened two frames in (x-hold-lead), seven (x-hold-lead7) and late in the fade
#         (x-hold-late: 12 frames in Chromium, 6 in WebKit); a 600 ms one begun with the jump (x-hold);
#         and on a page burning 40 ms of script a frame from the fold, reopened two and four frames in
#         (x-hold-busy, x-hold-busy4);
#   x     the page seeks, restarts (cancel, play) or reverses that 3000 ms one two frames after the reopen;
#         and the 600 ms one opened again late in the fade, so the fold copied it before it had a start
#         (x-hold-pend);
#   rest  site-css, site-pause (probe-s), rj8-site (probe-p, RJ_PAUSED=1), the rim's hand-off
#         (rj8-refold2, rj8-refold3), the fold in dark (fold-dark), and a CSS entrance animation that
#         has ended in each seat before the fold (x-ended, tools/r12/probe-xe.mjs).
#   css   the hold cell's 3000 ms animation as a CSS animation from the page's stylesheet, reopened two
#         frames in (x-cssrun-lead, probe-xe.mjs).
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
H=$L/tools/r12
E="$1"; READ="$2"; PART="$3"
if [ "$READ" = painted ]; then P=$L/tools/r10/painted; R=$L/readings/r12/painted; RD=; ALL=b12-base,b12-r11,b12-cure
else P=$L/tools/r10; R=$L/readings/r12; RD=frame; ALL=b12-r11,b12-cure; fi
TWO=b12-r11,b12-cure
mkdir -p "$R"
for f in b12-base b12-r11 b12-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
LATE=6; [ "$E" = chromium ] && LATE=12
LEAD="RJ_DUR=3000 RJ_LEAD=800"
run() { local out="$1"; shift; echo "$(date +%T) $E $READ $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
hold)
  cd "$H" || exit 1
  run x-hold-lead   READ=$RD RJ_SITE=hold RJ_REFOLD=2 $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $ALL
  run x-hold-late   READ=$RD RJ_SITE=hold RJ_REFOLD=$LATE $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-late.json" rj8 $ALL
  run x-hold-lead7  READ=$RD RJ_SITE=hold RJ_REFOLD=7 $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead7.json" rj8 $TWO
  run x-hold        READ=$RD RJ_SITE=hold RJ_REFOLD=2 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold.json" rj8 $TWO
  run x-hold-busy   READ=$RD RJ_SITE=hold RJ_BUSY=40 RJ_REFOLD=2 $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-busy.json" rj8 $TWO
  run x-hold-busy4  READ=$RD RJ_SITE=hold RJ_BUSY=40 RJ_REFOLD=4 $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-busy4.json" rj8 $TWO
  run x-hold-pend   READ=$RD RJ_SITE=hold RJ_REFOLD=$LATE REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-pend.json" rj8 $TWO ;;
x)
  cd "$H" || exit 1
  for m in seek restart rev; do
    run x-$m-lead READ=$RD RJ_SITE=$m RJ_REFOLD=2 $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-$m-lead.json" rj8 $ALL
  done ;;
rest)
  cd "$P" || exit 1
  run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
  run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=2 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
  run rj8-site     RJ_PAUSED=1 RJ_REFOLD=2 REPS=2 node probe-p.mjs "$E" "$R/$E-rj8-site.json" rj8 $TWO
  run rj8-refold2  RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
  run rj8-refold3  RJ_REFOLD=3 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold3.json" rj8 $TWO
  run fold-dark    SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold $TWO
  cd "$H" || exit 1
  run x-ended      READ=$RD RJ_SITE=ended REPS=2 node probe-xe.mjs "$E" "$R/$E-x-ended.json" rj8 $TWO ;;
css)
  cd "$H" || exit 1
  run x-cssrun-lead READ=$RD RJ_SITE=cssrun RJ_REFOLD=2 RJ_LEAD=800 REPS=2 node probe-xe.mjs "$E" "$R/$E-x-cssrun-lead.json" rj8 $TWO ;;
esac
echo "$(date +%T) $E $READ $PART done"
