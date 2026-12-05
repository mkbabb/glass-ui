#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (the round-15 critic): one part of my browser reads, to readings/critic-r15/.
# Trees: cr15-cure (release/11.2.0 at b172fbfed with cure.patch 1275225c), cr14-cure (the round-14 critic's: round
# 14's cure.patch 5c45888f on the same base; read only), cr15-alt and cr15-altb (cr15-cure with a change of mine to
# letGo: readings/critic-r15/alt-letgo.diff and alt-letgo-flush.diff; readings, not this lane's patches).
# Reduce Motion throughout.
#   rf     probe-c15.mjs, the dock opened again 1, 2 and 3 frames into the fold (REFOLD), and with REFOLD=1 RECLOSE=1;
#   plain  probe-c15.mjs, a fold alone: direct, contents, tfilter, tall, tlong, tdelay;
#   c14    the round-14 critic's probe-c14.mjs (held clock, pixels and the model): light, dark;
#   rt     the round-14 critic's probe-c14rt.mjs (the page's clock): contents, tfilter, tall;
#   s3     the builder's tools/r15/probe-s3.mjs, 1 read;
#   veil   the builder's tools/r14/probe-veil.mjs, the veil before the fold and three frames after, 1 read;
#   fold   tools/r14/painted/probe.mjs fold, and rj8 with the dock opened again two frames in, 1 read.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r15
E="$1"; PART="$2"
for f in cr14-cure cr15-cure cr15-alt cr15-altb; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
C=$L/tools/critic-r15
case "$PART" in
rf)
  cd "$C" || exit 1
  run rf1 REFOLD=1 node probe-c15.mjs "$E" "$R/$E-c15-rf1x.json" cr15-cure,cr15-alt,cr15-altb direct,tfilter,tall,tdelay
  run rf2 REFOLD=2 node probe-c15.mjs "$E" "$R/$E-c15-rf2x.json" cr15-alt,cr15-altb tfilter,tall
  run rf3 REFOLD=3 node probe-c15.mjs "$E" "$R/$E-c15-rf3x.json" cr15-cure,cr15-alt,cr15-altb tfilter,tall
  run rf1rc1 REFOLD=1 RECLOSE=1 node probe-c15.mjs "$E" "$R/$E-c15-rf1rc1.json" cr15-cure,cr15-alt,cr15-altb tfilter ;;
plain)
  cd "$C" || exit 1
  run plain node probe-c15.mjs "$E" "$R/$E-c15-plain.json" cr15-cure,cr15-alt,cr15-altb direct,contents,tfilter,tall,tlong,tdelay ;;
c14)
  cd "$L/tools/critic-r14" || exit 1
  run c14-light node probe-c14.mjs "$E" "$R/$E-c14.json" cr15-cure,cr15-altb direct,contents,pseudo,tfilter,tall
  run c14-dark SCHEME=dark node probe-c14.mjs "$E" "$R/$E-c14-dark.json" cr15-cure contents,tfilter ;;
rt)
  cd "$L/tools/critic-r14" || exit 1
  run rt node probe-c14rt.mjs "$E" "$R/$E-c14rt.json" cr15-cure contents,tfilter,tall ;;
s3)
  cd "$L/tools/r15" || exit 1
  run s3 REPS=1 node probe-s3.mjs "$E" "$R/$E-s3.json" cr14-cure,cr15-cure,cr15-altb ;;
veil)
  cd "$L/tools/r14" || exit 1
  run veil-before REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-before.json" cr15-cure,cr15-altb
  run veil-after3 VEIL_AFTER=3 REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-after3.json" cr15-cure,cr15-altb ;;
fold)
  cd "$L/tools/r14/painted" || exit 1
  run fold REPS=1 node probe.mjs "$E" "$R/$E-fold.json" fold cr15-cure,cr15-altb
  run rj8-refold2 RJ_REFOLD=2 REPS=1 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 cr15-cure,cr15-altb ;;
*) echo "no part $PART"; exit 2 ;;
esac
