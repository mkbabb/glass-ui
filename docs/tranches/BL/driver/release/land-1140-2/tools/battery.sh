#!/usr/bin/env bash
# battery.sh <chromium|webkit> [part...]: this seat's witnesses in one engine, inside one
# guarded browser run (WebKit under --exclusive webkit), one browser at a time. Parts:
#   clip    part 1's item: the clip cells on part 1's head (bm5 page `base`) and the cure
#           (`cut`), the deep cuts, then BM-5's own cells on the cure
#   shape   the corners fixes (tools/shape/fixes.mjs) on the lane's rows (`red`) and the head
#   hint    the show-again, turn and flip cells on the lane's rows and the head
#   latch   the latch critic's cells on the lane's rows and the head, then the lane's whole
#           witness on the head
#   bm5head BM-5's cells and the clip cells on the head's BM-5 page (`head`)
# Logs and a summary line a part in readings/battery-<engine>.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
E="$1"; shift; R=$L/readings; S=$R/battery-$E.txt
say() { echo "$(date +%T) $*" | tee -a "$S"; }
count() { echo "green $(grep -c '^GREEN' "$1") red $(grep -c '^RED' "$1")"; }
parts="${*:-clip shape hint latch bm5head}"
for part in $parts; do
  case $part in
    clip)
      cd "$L/tools/bm5" || exit 2
      node clip.mjs "$E" base,cut > "$R/bm5/clip-$E.log" 2>&1; say "clip rc=$? base: $(grep -cE "^GREEN $E base " "$R/bm5/clip-$E.log")/$(grep -cE "^[A-Z]+ +$E base " "$R/bm5/clip-$E.log") cut: $(grep -cE "^GREEN $E cut " "$R/bm5/clip-$E.log")/$(grep -cE "^[A-Z]+ +$E cut " "$R/bm5/clip-$E.log")"
      DEEP=1 ONLY=slidercut-clip-peek,slidercut-clip-peek-side node clip.mjs "$E" base,cut > "$R/bm5/clip-deep-$E.log" 2>&1; say "clip deep rc=$? $(count "$R/bm5/clip-deep-$E.log")"
      node readout.mjs "$E" cut > "$R/bm5/readout-cut-$E.log" 2>&1; say "readout cut rc=$? $(count "$R/bm5/readout-cut-$E.log")"
      node probe4.mjs "$E" --states cut --out "$R/bm5/r4-cut-$E.json" > "$R/bm5/r4-cut-$E.log" 2>&1; say "bm5 round 4 cut rc=$? $(count "$R/bm5/r4-cut-$E.log")"
      node probe-land.mjs "$E" --states cut --out "$R/bm5/land-cut-$E.json" > "$R/bm5/land-cut-$E.log" 2>&1; say "bm5 landing cells cut rc=$? $(count "$R/bm5/land-cut-$E.log")"
      node probe.mjs "$E" --states cut --out "$R/bm5/r3-cut-$E.json" > "$R/bm5/r3-cut-$E.log" 2>&1; say "bm5 rounds 1-3 cut rc=$? $(count "$R/bm5/r3-cut-$E.log")" ;;
    shape)
      # round 2: r1 is commit 90's tree (docs-changelog), red for the bars and the flip
      # round 2's second attempt: SHAPE_BUILDS=head reads the final head alone (the red
      # and r1 builds were read on 19 December); the log goes to shape/fixes-<engine>-<tag>.log
      sb=${SHAPE_BUILDS:-red,r1,head}; sl=$R/shape/fixes-$E${SHAPE_TAG:+-$SHAPE_TAG}.log
      node "$L/tools/shape/fixes.mjs" "$E" "$sb" > "$sl" 2>&1
      say "shape $sb rc=$? red: $(grep -c "^GREEN $E red" "$sl")/$(grep -cE "^[A-Z]+ +$E red" "$sl") r1: $(grep -c "^GREEN $E r1" "$sl")/$(grep -cE "^[A-Z]+ +$E r1" "$sl") head: $(grep -c "^GREEN $E head" "$sl")/$(grep -cE "^[A-Z]+ +$E head" "$sl")" ;;
    hint)
      node "$L/tools/hint/probe.mjs" --engine "$E" --builds red,head --cells reshow,turn,flip --label land > "$R/hint/probe-$E.log" 2>&1
      say "hint rc=$? $(tail -3 "$R/hint/probe-$E.log" | tr '\n' ' ' | cut -c1-300)" ;;
    latch)
      # round 2's second attempt: LATCH_RED=0 skips the lane's rows (read in WebKit on 19
      # December); the pointer ruling's red is the branch before it (r2)
      if [ "${LATCH_RED:-1}" = 1 ]; then node "$L/tools/latch/attack3.mjs" --dist "$L/trees/latch-dist-red" --engine "$E" --label attack-red --cells inverse,pseudo,focusstop,focusleft,focusbox > "$R/latch/attack-red-$E.log" 2>&1; say "latch attack red rc=$?"; fi
      node "$L/tools/latch/attack3.mjs" --dist "$L/trees/latch-dist-r2" --engine "$E" --label attack-r2${LATCH_TAG:+-$LATCH_TAG} --views "${LATCH_VIEWS:-1440x900,390x844}" --cells inverse,siteauto,pseudo > "$R/latch/attack-r2${LATCH_TAG:+-$LATCH_TAG}-$E.log" 2>&1; say "latch attack r2 rc=$?"
      node "$L/tools/latch/attack3.mjs" --dist "$L/trees/latch-dist-head" --engine "$E" --label attack-head${LATCH_TAG:+-$LATCH_TAG} --views "${LATCH_VIEWS:-1440x900,390x844}" --cells ${LATCH_CELLS:-inverse,siteauto,pseudo,focusstop,focusleft,focusbox} > "$R/latch/attack-head${LATCH_TAG:+-$LATCH_TAG}-$E.log" 2>&1; say "latch attack head rc=$?"
      [ "${LATCH_WITNESS:-1}" = 1 ] && node "$L/tools/latch/witness.mjs" --dist "$L/trees/latch-dist-head" --engine "$E" --label witness-head > "$R/latch/witness-head-$E.log" 2>&1; say "latch witness head rc=$? $(tail -1 "$R/latch/witness-head-$E.log" | cut -c1-200)" ;;
    readout)
      cd "$L/tools/bm5" || exit 2
      node readout.mjs "$E" cut > "$R/bm5/readout-cut-$E.log" 2>&1; say "readout cut rc=$? $(count "$R/bm5/readout-cut-$E.log")" ;;
    bm5head)
      cd "$L/tools/bm5" || exit 2
      node clip.mjs "$E" head > "$R/bm5/clip-head-$E.log" 2>&1; say "clip head rc=$? $(count "$R/bm5/clip-head-$E.log")"
      node readout.mjs "$E" head > "$R/bm5/readout-head-$E.log" 2>&1; say "readout head rc=$? $(count "$R/bm5/readout-head-$E.log")"
      node probe4.mjs "$E" --states head --out "$R/bm5/r4-head-$E.json" > "$R/bm5/r4-head-$E.log" 2>&1; say "bm5 round 4 head rc=$? $(count "$R/bm5/r4-head-$E.log")"
      node probe-land.mjs "$E" --states head --out "$R/bm5/land-head-$E.json" > "$R/bm5/land-head-$E.log" 2>&1; say "bm5 landing cells head rc=$? $(count "$R/bm5/land-head-$E.log")"
      node probe.mjs "$E" --states head --out "$R/bm5/r3-head-$E.json" > "$R/bm5/r3-head-$E.log" 2>&1; say "bm5 rounds 1-3 head rc=$? $(count "$R/bm5/r3-head-$E.log")" ;;
    *) say "no part $part" ;;
  esac
done
