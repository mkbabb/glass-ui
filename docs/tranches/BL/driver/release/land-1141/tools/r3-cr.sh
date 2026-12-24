#!/usr/bin/env bash
# Round 3's new cells in Chromium: the head, f7bb67b9f's src, v11.4.0's src.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; L=$D/tools/leg.sh; Y="$D/tools/yield.sh --timeout 40 --cpu-cores 0 --"
$Y "$L" head r3new chromium - chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce "a rotation" release-10-1-2.spec.ts
for t in r3was r3base; do $Y "$L" $t $t chromium - chromium-headless-new,coarse-touch "a rotation" release-10-1-2.spec.ts; done
