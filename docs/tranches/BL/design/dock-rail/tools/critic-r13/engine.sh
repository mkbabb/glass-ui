#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (the round-13 critic): one part of this critic's browser reads, every one the
# painted read, into readings/critic-r13/. Trees: cr13-base (release/11.2.0 at b172fbfed), cr13-r11 (round 11's
# GM-12 on it), cr13-cure (cure.patch on it). Reduce Motion; fourier's dock shape (pdock, fold=1).
#   hold    the builder's hand-off cells, unchanged probes (tools/r12/probe-xh.mjs): reopen two frames in, late,
#           and on a busy page four frames in; the page's seek and reverse two frames after a reopen.
#   rest    round 10's painted probes as they stand: site-css, site-pause, the rim's hand-off (RJ_REFOLD=2),
#           the fold in dark; the builder's ended CSS entrance (tools/r12/probe-xe.mjs, ended) and its CSS run.
#   attack  this critic's cells (tools/critic-r13/probe-c13.mjs): pseudo, restyle (color, dur, state),
#           rate and trans (each also reopened two frames in).
#   leak    probe-c13.mjs leak, C13_LEAK=inf, fin, glide, 6 cycles each.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r13
mkdir -p "$R"
E="$1"; PART="$2"
for f in cr13-base cr13-r11 cr13-cure; do
    [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }
done
ALL=cr13-base,cr13-r11,cr13-cure; TWO=cr13-r11,cr13-cure
LATE=6; [ "$E" = chromium ] && LATE=12
LEAD="RJ_DUR=3000 RJ_LEAD=800"
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
hold)
  cd "$L/tools/r12" || exit 1
  run x-hold-lead  RJ_SITE=hold RJ_REFOLD=2 $LEAD REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $ALL
  run x-hold-late  RJ_SITE=hold RJ_REFOLD=$LATE $LEAD REPS=1 node probe-xh.mjs "$E" "$R/$E-x-hold-late.json" rj8 $ALL
  run x-hold-busy4 RJ_SITE=hold RJ_BUSY=40 RJ_REFOLD=4 $LEAD REPS=1 node probe-xh.mjs "$E" "$R/$E-x-hold-busy4.json" rj8 $TWO
  run x-seek-lead  RJ_SITE=seek RJ_REFOLD=2 $LEAD REPS=1 node probe-xh.mjs "$E" "$R/$E-x-seek-lead.json" rj8 $ALL
  run x-rev-lead   RJ_SITE=rev RJ_REFOLD=2 $LEAD REPS=1 node probe-xh.mjs "$E" "$R/$E-x-rev-lead.json" rj8 $ALL ;;
rest)
  cd "$L/tools/r10/painted" || exit 1
  run site-css     RJ_SITE=css RJ_REFOLD=2 REPS=1 node probe-s.mjs "$E" "$R/$E-site-css.json" rj8 $ALL
  run site-pause   RJ_SITE=pause RJ_REFOLD=2 REPS=1 node probe-s.mjs "$E" "$R/$E-site-pause.json" rj8 $ALL
  run rj8-refold2  RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
  run fold-dark    SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold $TWO
  cd "$L/tools/r12" || exit 1
  run x-ended      RJ_SITE=ended REPS=2 node probe-xe.mjs "$E" "$R/$E-x-ended.json" rj8 $TWO
  run x-cssrun     RJ_SITE=cssrun RJ_REFOLD=2 RJ_LEAD=800 REPS=1 node probe-xe.mjs "$E" "$R/$E-x-cssrun-lead.json" rj8 $TWO ;;
attack)
  cd "$L/tools/critic-r13" || exit 1
  run pseudo       REPS=2 node probe-c13.mjs "$E" "$R/$E-c13-pseudo.json" pseudo $TWO
  for k in color dur state; do run restyle-$k C13_RESTYLE=$k node probe-c13.mjs "$E" "$R/$E-c13-restyle-$k.json" restyle $TWO; done
  run rate         node probe-c13.mjs "$E" "$R/$E-c13-rate.json" rate $ALL
  run rate-r2      C13_REFOLD=2 node probe-c13.mjs "$E" "$R/$E-c13-rate-refold2.json" rate $ALL
  run trans        node probe-c13.mjs "$E" "$R/$E-c13-trans.json" trans $ALL
  run trans-r2     C13_REFOLD=2 node probe-c13.mjs "$E" "$R/$E-c13-trans-refold2.json" trans $ALL ;;
leak)
  cd "$L/tools/critic-r13" || exit 1
  for k in inf fin glide; do run leak-$k C13_LEAK=$k C13_CYCLES=6 node probe-c13.mjs "$E" "$R/$E-c13-leak-$k.json" leak $ALL; done ;;
esac
echo "$(date +%T) $E $PART done"
