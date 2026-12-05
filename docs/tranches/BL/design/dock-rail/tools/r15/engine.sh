#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (round 15): one part of this round's browser reads, to readings/r15/. Trees:
# cr14-base (release/11.2.0 at b172fbfed) and cr14-cure (round 14's cure.patch, 5c45888f, on it), the round-14
# critic's trees and builds, read only; b15-cure (this round's). Reduce Motion throughout.
#   c14   the round-14 critic's probe-c14.mjs (Playwright's held clock; pixels and the model, which counts a
#         `display: contents` element as 1): a red dot in the trailing persistent region, the dock opened then folded;
#         light: direct, contents, pseudo, tfilter, tall on cr14-cure and b15-cure, and contents on cr14-base;
#         dark: direct, contents, pseudo, tfilter on cr14-cure and b15-cure;
#   rt    the round-14 critic's probe-c14rt.mjs (the page's own clock, the painted read, the model): direct, contents,
#         tfilter, tall, 2 reads, light; contents and tfilter, 1 read, dark; on cr14-cure and b15-cure;
#   s3    probe-s3.mjs: a change during a fade that is not a change back, the hold's look per frame, 2 reads;
#   fade  the fade's own cells as round 14 read them (tools/r14/painted/probe.mjs fold, fold dark, kfade, rj8 with the
#         dock opened again two frames into the fold; probe-xe.mjs x-ended; probe-xh.mjs x-hold-lead), 2 reads;
#   veil  round 14's probe-veil.mjs (daraksha's veil 60 ms before the fold, and three frames after it), 2 reads;
#   leak  the round-13 critic's probe-c13.mjs `leak` (inf, 6 folds and opens).
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r15
E="$1"; PART="$2"
TWO=cr14-cure,b15-cure
for f in cr14-base cr14-cure b15-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
c14)
  cd "$L/tools/critic-r14" || exit 1
  run c14-light node probe-c14.mjs "$E" "$R/$E-c14.json" $TWO direct,contents,pseudo,tfilter,tall
  run c14-base node probe-c14.mjs "$E" "$R/$E-c14-base.json" cr14-base contents
  run c14-dark SCHEME=dark node probe-c14.mjs "$E" "$R/$E-c14-dark.json" $TWO direct,contents,pseudo,tfilter ;;
rt)
  cd "$L/tools/critic-r14" || exit 1
  for i in 1 2; do run rt-$i node probe-c14rt.mjs "$E" "$R/$E-c14rt-$i.json" $TWO direct,contents,tfilter,tall; done
  run rt-dark SCHEME=dark node probe-c14rt.mjs "$E" "$R/$E-c14rt-dark.json" $TWO contents,tfilter ;;
s3)
  cd "$L/tools/r15" || exit 1
  run s3 REPS=2 node probe-s3.mjs "$E" "$R/$E-s3.json" $TWO ;;
fade)
  cd "$L/tools/r14/painted" || exit 1
  run fold        REPS=2 node probe.mjs "$E" "$R/$E-fold.json" fold $TWO
  run fold-dark   SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold $TWO
  run kfade       REPS=2 node probe.mjs "$E" "$R/$E-kfade.json" kfade $TWO
  run rj8-refold2 RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $TWO
  cd "$L/tools/r14" || exit 1
  run x-ended     RJ_SITE=ended REPS=2 node probe-xe.mjs "$E" "$R/$E-x-ended.json" rj8 $TWO
  cd "$L/tools/r12" || exit 1
  run x-hold-lead RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $TWO ;;
veil)
  cd "$L/tools/r14" || exit 1
  run veil-before REPS=2 node probe-veil.mjs "$E" "$R/$E-veil-before.json" $TWO
  run veil-after3 VEIL_AFTER=3 REPS=2 node probe-veil.mjs "$E" "$R/$E-veil-after3.json" $TWO ;;
leak)
  cd "$L/tools/critic-r13" || exit 1
  run leak-inf C13_LEAK=inf C13_CYCLES=6 node probe-c13.mjs "$E" "$R/$E-leak-inf.json" leak $TWO ;;
*) echo "no part $PART"; exit 2 ;;
esac
