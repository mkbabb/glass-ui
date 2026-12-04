#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (the round-14 critic): one part of the critic's browser reads, to
# readings/critic-r14/. Trees: cr14-base (release/11.2.0 at b172fbfed), cr14-r12 (round 12's GM-12 on it),
# cr14-cure (this round's cure.patch on it). Reduce Motion throughout.
#   c14    probe-c14.mjs: a red dot in the trailing persistent region, read by pixels and by the model through an
#          open and a fold on the held clock; modes direct, contents, pseudo, tfilter, tall, light; then contents,
#          pseudo and tfilter in dark on cr14-r12 and cr14-cure;
#   veil   the builder's probe-veil.mjs (daraksha's veil 60 ms before the fold, and three frames after it), 1 read
#          per tree on cr14-r12 and cr14-cure;
#   leak   the round-13 critic's probe-c13.mjs `leak` (inf) on cr14-r12 and cr14-cure;
#   rt     probe-c14rt.mjs: the dot on the page's own clock (the painted read, the model), modes contents, tfilter
#          and tall, on cr14-r12 and cr14-cure, 2 reads each (the file's cells are per read);
#   alt    the same reads on cr14-alt (cr14-cure with readings/critic-r14/alt-faces.diff, a reading of mine): probe-c14.mjs
#          (direct, contents, tfilter, tall), probe-c14rt.mjs (contents, tfilter, tall, 2 reads) and the builder's
#          probe-veil.mjs (60 ms before the fold and three frames after it, 1 read).
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r14
E="$1"; PART="$2"
for f in cr14-base cr14-r12 cr14-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
c14)
  cd "$L/tools/critic-r14" || exit 1
  run c14-light node probe-c14.mjs "$E" "$R/$E-c14.json" cr14-base,cr14-r12,cr14-cure direct,contents,pseudo,tfilter,tall
  run c14-dark SCHEME=dark node probe-c14.mjs "$E" "$R/$E-c14-dark.json" cr14-r12,cr14-cure contents,pseudo,tfilter ;;
veil)
  cd "$L/tools/r14" || exit 1
  run veil-before REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-before.json" cr14-r12,cr14-cure
  run veil-after3 VEIL_AFTER=3 REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-after3.json" cr14-r12,cr14-cure ;;
leak)
  cd "$L/tools/critic-r13" || exit 1
  run leak-inf C13_LEAK=inf node probe-c13.mjs "$E" "$R/$E-leak-inf.json" leak cr14-r12,cr14-cure ;;
rt)
  cd "$L/tools/critic-r14" || exit 1
  for i in 1 2; do run rt-$i node probe-c14rt.mjs "$E" "$R/$E-c14rt-$i.json" cr14-r12,cr14-cure contents,tfilter,tall; done ;;
alt)
  [ -f "$L/trees/cr14-alt/slim-dist-r6/index.html" ] || { echo "no build: cr14-alt"; exit 3; }
  cd "$L/tools/critic-r14" || exit 1
  run alt-c14 node probe-c14.mjs "$E" "$R/$E-alt-c14.json" cr14-alt direct,contents,tfilter,tall
  for i in 1 2; do run alt-rt-$i node probe-c14rt.mjs "$E" "$R/$E-alt-c14rt-$i.json" cr14-alt contents,tfilter,tall; done
  cd "$L/tools/r14" || exit 1
  run alt-veil-before REPS=1 node probe-veil.mjs "$E" "$R/$E-alt-veil-before.json" cr14-alt
  run alt-veil-after3 VEIL_AFTER=3 REPS=1 node probe-veil.mjs "$E" "$R/$E-alt-veil-after3.json" cr14-alt ;;
*) echo "no part $PART"; exit 2 ;;
esac
