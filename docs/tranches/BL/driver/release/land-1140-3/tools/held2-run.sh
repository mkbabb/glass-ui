#!/usr/bin/env bash
# held2-run.sh <chromium|webkit> [<label>...]: round 2's reading of the hold with a ref in
# v-latch's binding and the host rendered again (HOLD=ref), the four held cells and the
# writes cell, on trees/latch-dist-<label> (r1 the branch's ccfa0f049, r2 the fix's head),
# at 1440x900 and 390x844, motion allowed and reduced, light and dark; Chromium with the GPU
# and ANGLE flags. One node process (one browser) at a time. Run the whole of it under the
# guard (WebKit under --exclusive webkit). HOLD=bool reads the page's boolean form instead;
# the readings are labelled held2-<HOLD>-… (the first run, before this, held2-<label>-…, ref).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
E="$1"; shift; LABELS="${*:-r1 r2}"; HOLD="${HOLD:-ref}"
cd "$L/tools/latch" || exit 2
for b in $LABELS; do
  for wh in 1440x900 390x844; do
    for m in no-preference reduce; do
      HOLD=$HOLD W=${wh%x*} H=${wh#*x} MOTION=$m GPU=$([ "$E" = chromium ] && echo 1 || echo 0) \
        node witness.mjs --dist "$L/trees/latch-dist-$b" --engine "$E" --label "held2-$HOLD-$b-$wh-$m" --cells held-across,held-out,held-in,held-take,writes \
        2>&1 | tail -1 | sed "s#^#$b $wh $m: #"
    done
  done
done
