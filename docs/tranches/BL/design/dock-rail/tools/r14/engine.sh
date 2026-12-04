#!/usr/bin/env bash
# engine.sh <chromium|webkit> <part> (round 14): one part of this round's browser reads, each frame read after its
# animation-frame callbacks, style and layout (the painted read), to readings/r14/. Trees: b14-base
# (release/11.2.0 at b172fbfed), b14-r12 (round 12's GM-12 on it), b14-cure (this round's). Reduce Motion;
# fourier's dock shape (pdock, fold=1) unless named. What a frame paints of an element is its opacity times the
# `opacity()` in its filter (tools/r14/painted/probe.mjs, probe-xe.mjs, probe-veil.mjs), so the trees read alike.
#   veil   daraksha's veil (the plate and both seat regions to opacity 0 on their own 233 ms ease-out, the
#          dock's shadow off) set 60 ms before the fold (veil-before) and three frames after it (veil-after3),
#          2 reads per tree (probe-veil.mjs);
#   fade   the fold in light and in dark (round 10's `fold` cell), keyframes' shape (`kfade`: Play its one
#          persistent seat, open then close), the rim's hand-off (`rj8`, the dock opened again two frames
#          into the fold), the ended CSS entrance (`x-ended`) and a page's 3000 ms animation handed back two
#          frames into the fold (`x-hold-lead`, round 12's probe-xh.mjs, which reads times only);
#   leak   the round-13 critic's leak cells (probe-c13.mjs `leak`): a page's loop (inf), a page's 3000 ms
#          animation begun before each change (fin), the ring's glide (glide), 6 folds and opens each;
#   mech   with no dock, on a bare page: does `filter: opacity()` on a glass element paint as `opacity` does
#          (probe-glass.mjs), and how each way of fading an element composes with a site's own opacity fade set
#          before or during it (probe-mech.mjs);
#   idle   the round-13 critic's probe-idle.mjs (Chromium): 12 folds and opens with a page's loop, the page
#          cancelling it, then the main thread's task time over 2 s three times and the live DOM nodes.
# Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r14
E="$1"; PART="$2"
ALL=b14-base,b14-r12,b14-cure; TWO=b14-r12,b14-cure
for f in b14-base b14-r12 b14-cure; do [ -f "$L/trees/$f/slim-dist-r6/index.html" ] || { echo "no build: $f"; exit 3; }; done
run() { local out="$1"; shift; echo "$(date +%T) $E $out"; env "$@"; echo "rc=$?"; }
case "$PART" in
mech)
  cd "$L/tools/r14" || exit 1
  run glass node probe-glass.mjs "$E" "$R/glass-$E.json"
  run mech  node probe-mech.mjs "$E" "$R/mech-$E.json" ;;
veil)
  cd "$L/tools/r14" || exit 1
  run veil-before REPS=2 node probe-veil.mjs "$E" "$R/$E-veil-before.json" $ALL
  run veil-after3 VEIL_AFTER=3 REPS=2 node probe-veil.mjs "$E" "$R/$E-veil-after3.json" $ALL ;;
fade)
  cd "$L/tools/r14/painted" || exit 1
  run fold        REPS=2 node probe.mjs "$E" "$R/$E-fold.json" fold $TWO
  run fold-dark   SCHEME=dark REPS=2 node probe.mjs "$E" "$R/$E-fold-dark.json" fold $TWO
  run kfade       REPS=2 node probe.mjs "$E" "$R/$E-kfade.json" kfade $TWO
  run rj8-refold2 RJ_REFOLD=2 REPS=2 node probe.mjs "$E" "$R/$E-rj8-refold2.json" rj8 $ALL
  cd "$L/tools/r14" || exit 1
  run x-ended     RJ_SITE=ended REPS=2 node probe-xe.mjs "$E" "$R/$E-x-ended.json" rj8 $TWO
  cd "$L/tools/r12" || exit 1
  run x-hold-lead RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$R/$E-x-hold-lead.json" rj8 $TWO ;;
leak)
  cd "$L/tools/critic-r13" || exit 1
  for k in inf fin glide; do
    run leak-$k C13_LEAK=$k C13_CYCLES=6 node probe-c13.mjs "$E" "$R/$E-leak-$k.json" leak $ALL
  done ;;
idle)
  cd "$L/tools/critic-r13" || exit 1
  run idle C13_CYCLES=12 node probe-idle.mjs "$R/chromium-idle.json" $ALL ;;
esac
