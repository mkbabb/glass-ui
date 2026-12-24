#!/usr/bin/env bash
# The focus sweep in Chromium on the head and on v11.4.0's src.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; W=/Users/mkbabb/Programming/.glass-release-1141
trap 'rm -f "$W/tests-visual/zz-r3.spec.ts" "$D/trees/base/tests-visual/zz-r3.spec.ts"' EXIT
for t in head r3base; do
    T=$W; [ "$t" = head ] || T=$D/trees/base
    cp "$D/tools/zz-r3.spec.ts" "$T/tests-visual/zz-r3.spec.ts"
    "$D/tools/yield.sh" --timeout 60 --cpu-cores 0 -- "$D/tools/leg.sh" $t sweep3-$t chromium - chromium-headless-new "focus sweep" zz-r3.spec.ts
    grep "^SW " "$D/readings/w-sweep3-$t.chromium.log" > "$D/readings/sweep3-$t.txt"
done
