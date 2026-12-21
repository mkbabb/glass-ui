#!/usr/bin/env bash
# held-run.sh <chromium|webkit>: the hold's four cells and the writes cell on trees/c-latch-base
# and trees/c-latch-cure, at 1440x900 and 390x844, motion allowed and reduced, light and
# dark; Chromium with the GPU and ANGLE flags. One node process (one browser) at a time.
# Run the whole of it under the guard (WebKit under --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
C=$L/critique-r1; E="$1"
cd "$C/tools/latch" || exit 2
for b in base cure; do
  for wh in 1440x900 390x844; do
    for m in no-preference reduce; do
      W=${wh%x*} H=${wh#*x} MOTION=$m GPU=$([ "$E" = chromium ] && echo 1 || echo 0) \
        node witness.mjs --dist "$L/trees/c-latch-$b" --engine "$E" --label "held-$b-$wh-$m" --cells held-across,held-out,held-in,held-take,writes \
        2>&1 | tail -1 | sed "s#^#$b $wh $m: #"
    done
  done
done
