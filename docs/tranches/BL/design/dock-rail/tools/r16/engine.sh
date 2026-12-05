#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (round 16): one part of this round's browser reads, to readings/r16/. Trees:
# cr15-cure (round 15's cure.patch, 1275225c, on release/11.2.0 at b172fbfed: the round-15 critic's tree and build,
# read only) and b16-cure (this round's). Reduce Motion throughout. The probes are the round-15 critic's
# probe-c15.mjs, the round-14 critic's probe-c14.mjs and probe-c14rt.mjs, and this lane's probe-s3.mjs,
# probe-veil.mjs and painted/probe.mjs, all as they stand.
#   rf     probe-c15.mjs, a change in or after the fold's first frames: the dock opened again 1 frame into the fold
#          (2 reads), 2 and 3 frames in; opened again 1 frame in and folded again 1 frame after (2 reads); opened again
#          3 frames in and folded again 2 frames after; the region's own filter transition (rfilter) in both;
#   plain  probe-c15.mjs, a fold alone: direct, contents, tfilter, tall, tlong, tdelay;
#   c14    probe-c14.mjs (held clock, pixels and the model): light, dark;
#   rt     probe-c14rt.mjs (the page's clock): contents, tfilter, tall;
#   s3     probe-s3.mjs, 1 read;
#   veil   probe-veil.mjs, the veil 60 ms before the fold and three frames after it, 1 read;
#   fold   painted/probe.mjs fold, and rj8 with the dock opened again two frames in (the rim's hand-off), 1 read.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r16
E="$1"; PART="$2"
TWO=cr15-cure,b16-cure
for f in cr15-cure b16-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
C=$L/tools/critic-r15
case "$PART" in
rf)
  cd "$C" || exit 1
  for i in 1 2; do run rf1-$i REFOLD=1 node probe-c15.mjs "$E" "$R/$E-rf1-$i.json" $TWO direct,tfilter,tall,tdelay,tlong; done
  run rf2 REFOLD=2 node probe-c15.mjs "$E" "$R/$E-rf2.json" $TWO tfilter,tall
  run rf3 REFOLD=3 node probe-c15.mjs "$E" "$R/$E-rf3.json" $TWO tfilter,tall
  for i in 1 2; do run rf1rc1-$i REFOLD=1 RECLOSE=1 node probe-c15.mjs "$E" "$R/$E-rf1rc1-$i.json" $TWO tfilter,tall; done
  run rf3rc2 REFOLD=3 RECLOSE=2 node probe-c15.mjs "$E" "$R/$E-rf3rc2.json" $TWO tfilter
  run rf1-region REFOLD=1 node probe-c15.mjs "$E" "$R/$E-rf1-region.json" b16-cure rfilter
  run rf3rc2-region REFOLD=3 RECLOSE=2 node probe-c15.mjs "$E" "$R/$E-rf3rc2-region.json" b16-cure rfilter ;;
plain)
  cd "$C" || exit 1
  run plain node probe-c15.mjs "$E" "$R/$E-plain.json" $TWO direct,contents,tfilter,tall,tlong,tdelay ;;
c14)
  cd "$L/tools/critic-r14" || exit 1
  run c14-light node probe-c14.mjs "$E" "$R/$E-c14.json" $TWO direct,contents,pseudo,tfilter,tall
  run c14-dark SCHEME=dark node probe-c14.mjs "$E" "$R/$E-c14-dark.json" $TWO contents,tfilter ;;
rt)
  cd "$L/tools/critic-r14" || exit 1
  run rt node probe-c14rt.mjs "$E" "$R/$E-c14rt.json" $TWO contents,tfilter,tall ;;
s3)
  cd "$L/tools/r15" || exit 1
  run s3 REPS=1 node probe-s3.mjs "$E" "$R/$E-s3.json" $TWO ;;
veil)
  cd "$L/tools/r14" || exit 1
  run veil-before REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-before.json" $TWO
  run veil-after3 VEIL_AFTER=3 REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-after3.json" $TWO ;;
fold)
  cd "$L/tools/r14/painted" || exit 1
  run fold REPS=1 node probe.mjs "$E" "$R/$E-fold.json" fold $TWO
  run rj8-refold2 RJ_REFOLD=2 REPS=1 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $TWO ;;
*) echo "no part $PART"; exit 2 ;;
esac
