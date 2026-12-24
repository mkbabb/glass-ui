#!/usr/bin/env bash
# Round 2's witnesses in Chromium, one leg a guarded call: the new cells on four trees, then
# rows 1 to 3 and the rest read on the head.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; L=$D/tools/leg.sh; Y="$D/tools/yield.sh --timeout 40 --cpu-cores 0 --"
N="a rotation"
A="after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its|a rotation"
P4=chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce
$Y "$L" head r2new chromium - $P4 "$N" release-10-1-2.spec.ts
for t in r2was r2plant r2base; do $Y "$L" $t $t chromium - chromium-headless-new,coarse-touch "$N" release-10-1-2.spec.ts; done
[ "${1:-}" = new ] || $Y "$L" head r2all chromium - $P4 "$A" release-10-1-3.spec.ts release-10-1-2.spec.ts
