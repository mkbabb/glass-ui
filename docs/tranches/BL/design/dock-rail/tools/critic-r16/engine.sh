#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (the round-16 critic): one part of my browser reads, to readings/critic-r16/.
# Trees: cr16-cure (release/11.2.0 at b172fbfed with this round's cure.patch c141ea8c), cr15-cure (the round-15
# critic's: round 15's cure.patch 1275225c on the same base, with that critic's build; read only). Reduce Motion
# throughout. Run under guarded (WebKit with --exclusive webkit).
#   rf     probe-c16.mjs, the dock opened again in the fold's first frame (REFOLD=1), 8 modes, both trees;
#   rf1b   a second read of the same on the cure;
#   rf23   REFOLD=2 and REFOLD=3, tfilter and tall, both trees;
#   rc     REFOLD=1 RECLOSE=1 (tfilter, tall) and REFOLD=3 RECLOSE=2 (tfilter), both trees;
#   at     AT=task and AT=timeout (the reopen in the fold's own task, and in a task of its own), both trees;
#   plain  a fold alone, 7 modes, the cure;
#   dark   REFOLD=1, tfilter and tall, in the dark scheme, both trees;
#   c14    the round-14 critic's probe-c14.mjs (held clock): light, dark, the cure;
#   s3     the builder's tools/r15/probe-s3.mjs, 1 read;
#   veil   tools/r14/probe-veil.mjs, the veil before the fold and three frames after, 1 read;
#   fold   tools/r14/painted/probe.mjs fold, and rj8 with the dock opened again two frames in, 1 read.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r16
E="$1"; PART="$2"
for f in cr15-cure cr16-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
C=$L/tools/critic-r16
B=cr15-cure,cr16-cure
case "$PART" in
rf)
  cd "$C" || exit 1
  run rf1 REFOLD=1 node probe-c16.mjs "$E" "$R/$E-rf1.json" $B direct,contents,tfilter,tall,tdelay,tlong,tbright,tinline ;;
rf1b)
  cd "$C" || exit 1
  run rf1b REFOLD=1 node probe-c16.mjs "$E" "$R/$E-rf1b.json" cr16-cure tfilter,tall,tdelay,tlong,tbright,tinline ;;
rf23)
  cd "$C" || exit 1
  run rf2 REFOLD=2 node probe-c16.mjs "$E" "$R/$E-rf2.json" $B tfilter,tall
  run rf3 REFOLD=3 node probe-c16.mjs "$E" "$R/$E-rf3.json" $B tfilter,tall ;;
rc)
  cd "$C" || exit 1
  run rf1rc1 REFOLD=1 RECLOSE=1 node probe-c16.mjs "$E" "$R/$E-rf1rc1.json" $B tfilter,tall
  run rf3rc2 REFOLD=3 RECLOSE=2 node probe-c16.mjs "$E" "$R/$E-rf3rc2.json" $B tfilter ;;
at)
  cd "$C" || exit 1
  run at-task AT=task node probe-c16.mjs "$E" "$R/$E-at-task.json" $B direct,tfilter,tall
  run at-timeout AT=timeout node probe-c16.mjs "$E" "$R/$E-at-timeout.json" $B direct,tfilter,tall ;;
plain)
  cd "$C" || exit 1
  run plain node probe-c16.mjs "$E" "$R/$E-plain.json" cr16-cure direct,contents,tfilter,tall,tlong,tdelay,tbright ;;
dark)
  cd "$C" || exit 1
  run rf1-dark SCHEME=dark REFOLD=1 node probe-c16.mjs "$E" "$R/$E-rf1-dark.json" $B tfilter,tall ;;
c14)
  cd "$L/tools/critic-r14" || exit 1
  run c14-light node probe-c14.mjs "$E" "$R/$E-c14.json" cr16-cure direct,contents,pseudo,tfilter,tall
  run c14-dark SCHEME=dark node probe-c14.mjs "$E" "$R/$E-c14-dark.json" cr16-cure contents,tfilter ;;
s3)
  cd "$L/tools/r15" || exit 1
  run s3 REPS=1 node probe-s3.mjs "$E" "$R/$E-s3.json" cr16-cure ;;
veil)
  cd "$L/tools/r14" || exit 1
  run veil-before REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-before.json" cr16-cure
  run veil-after3 VEIL_AFTER=3 REPS=1 node probe-veil.mjs "$E" "$R/$E-veil-after3.json" cr16-cure ;;
fold)
  cd "$L/tools/r14/painted" || exit 1
  run fold REPS=1 node probe.mjs "$E" "$R/$E-fold.json" fold cr16-cure
  run rj8-refold2 RJ_REFOLD=2 REPS=1 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 cr16-cure ;;
*) echo "no part $PART"; exit 2 ;;
esac
