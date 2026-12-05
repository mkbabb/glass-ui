#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (round 17): one part of this round's browser reads, to readings/r17/. Trees:
# cr14-base (the round-14 critic's archive of b172fbfed with no GM-12, and its build; read only), b17-r16 (b172fbfed
# with round 16's cure.patch, c141ea8c) and b17-cure (b17-r16 with the round-16 critic's alt.diff and its three unit
# cases). Reduce Motion throughout. The probes are the round-16 critic's probe-c16.mjs, probe-c16w.mjs and
# probe-c16s.mjs, the round-14 critic's probe-c14.mjs and probe-c14rt.mjs, and this lane's probe-s3.mjs,
# probe-veil.mjs and painted/probe.mjs, all as they stand.
#   write   probe-c16w.mjs, the page writing the seat's own filter (brightness(0.5)) during the fade: in the fold's
#           own task, its first frame and its fourth (direct, tfilter; the three trees); and in the first frame with
#           the dock opened again in it (direct; b17-r16, b17-cure);
#   shadow  probe-c16s.mjs, a site's own box-shadow in the dock root's style through a fold (the three trees);
#   rf      probe-c16.mjs, the dock opened again in the fold's first frame: direct, contents, tfilter, tall, tdelay;
#           and opened again in the first frame and folded again one frame after (tfilter, tall);
#   plain   probe-c16.mjs, a fold alone: direct, contents, tfilter, tall, tdelay;
#   c14     probe-c14.mjs (held clock, pixels and the model): light (direct, contents, pseudo, tfilter, tall), dark
#           (contents, tfilter), open and fold;
#   rt      probe-c14rt.mjs (the page's clock): contents, tfilter, tall, open and fold;
#   s3      probe-s3.mjs, 1 read;
#   veil    probe-veil.mjs, the veil 60 ms before the fold and three frames after it, 1 read;
#   fold    painted/probe.mjs fold, and rj8 with the dock opened again two frames in (the rim's hand-off), 1 read.
# Every part but write and shadow reads b17-r16 and b17-cure side by side. Run under guarded (WebKit with
# --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r17
E="$1"; PART="$2"
TWO=b17-r16,b17-cure
THREE=cr14-base,b17-r16,b17-cure
for f in cr14-base b17-r16 b17-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
C=$L/tools/critic-r16
case "$PART" in
write)
  cd "$C" || exit 1
  for w in 0 1 4; do run write$w WRITE_AT=$w node probe-c16w.mjs "$E" "$R/$E-write$w.json" $THREE direct,tfilter; done
  run write1-rf WRITE_AT=1 REFOLD=1 node probe-c16w.mjs "$E" "$R/$E-write1-rf.json" $TWO direct ;;
shadow)
  cd "$C" || exit 1
  run shadow node probe-c16s.mjs "$E" "$R/$E-shadow.json" $THREE ;;
rf)
  cd "$C" || exit 1
  run rf1 REFOLD=1 node probe-c16.mjs "$E" "$R/$E-rf1.json" $TWO direct,contents,tfilter,tall,tdelay
  run rf1rc1 REFOLD=1 RECLOSE=1 node probe-c16.mjs "$E" "$R/$E-rf1rc1.json" $TWO tfilter,tall ;;
plain)
  cd "$C" || exit 1
  run plain node probe-c16.mjs "$E" "$R/$E-plain.json" $TWO direct,contents,tfilter,tall,tdelay ;;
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
