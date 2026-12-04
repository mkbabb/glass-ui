#!/usr/bin/env bash
# engine-alt.sh <chromium|webkit> <part> (the round-13 critic): the reading for B1 on trees/cr13-alt (the cure with a
# copy's animations cancelled when the copy is removed, readings/critic-r13/alt-drop.diff), painted read, into
# readings/critic-r13/alt/.
#   leak  probe-c13.mjs leak, C13_LEAK=inf, fin, glide, 6 cycles each, on cr13-cure and cr13-alt.
#   fade  the fade's own cells on cr13-alt beside cr13-cure: the rim's hand-off (RJ_REFOLD=2, round 10's
#         painted probe.mjs), the hand-off of a page's animation (tools/r12/probe-xh.mjs hold, reopen two
#         frames in), the ended entrance (tools/r12/probe-xe.mjs ended), the fold in dark.
#   veil  probe-c13.mjs veil (daraksha's veil set 60 ms before the fold) on cr13-base, cr13-r11, cr13-cure, cr13-alt.
#   idle  (Chromium) probe-idle.mjs on cr13-base, cr13-r11, cr13-cure and cr13-alt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r13/alt
mkdir -p "$R"
E="$1"; PART="$2"
for f in cr13-cure cr13-alt; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
TWO=cr13-cure,cr13-alt
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
leak)
  cd "$L/tools/critic-r13" || exit 1
  for k in inf fin glide; do run leak-$k C13_LEAK=$k C13_CYCLES=6 node probe-c13.mjs "$E" "$R/$E-c13-leak-$k.json" leak $TWO; done ;;
fade)
  cd "$L/tools/r10/painted" || exit 1
  run rj8-refold2 RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $TWO
  run fold-dark   SCHEME=dark REPS=1 node probe.mjs "$E" "$R/$E-fold-dark.json" fold $TWO
  cd "$L/tools/r12" || exit 1
  run x-hold-lead RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=1 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $TWO
  run x-ended     RJ_SITE=ended REPS=1 node probe-xe.mjs "$E" "$R/$E-x-ended.json" rj8 $TWO ;;
veil)
  cd "$L/tools/critic-r13" || exit 1
  run veil REPS=2 node probe-c13.mjs "$E" "$R/$E-c13-veil.json" veil cr13-base,cr13-r11,cr13-cure,cr13-alt ;;
idle)
  cd "$L/tools/critic-r13" || exit 1
  run idle C13_CYCLES=12 node probe-idle.mjs "$R/chromium-idle.json" cr13-base,cr13-r11,cr13-cure,cr13-alt ;;
esac
echo "$(date +%T) $E $PART done"
