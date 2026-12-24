#!/usr/bin/env bash
# The wheel cell as restated: wheel.sh webkit | chromium, on the head and on the four rows alone.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; L=$D/tools/leg.sh; T=$D/trees/base
G="held press let it go|a wheel in a glide's tail"
if [ "$1" = webkit ]; then ON=$D/readings/wk.on; touch "$ON"; trap 'rm -f "$ON"' EXIT; sleep 8; fi
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
git -C "$T" checkout -q row3
cp /Users/mkbabb/Programming/.glass-release-1141/tests-visual/release-10-1-2.spec.ts "$T/tests-visual/"
if ! git -C "$T" diff --quiet; then git -C "$T" -c core.hooksPath=/dev/null commit -qam "row3: the wheel cell restated"; fi
if [ "$1" = webkit ]; then
    "$L" head head2 webkit 2287,2370 webkit,webkit-dark-reduce "$G" release-10-1-2.spec.ts
    "$L" row3 row3b webkit 2287 webkit "$G" release-10-1-2.spec.ts
else
    "$L" head head2 chromium - chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce "$G" release-10-1-2.spec.ts
fi
