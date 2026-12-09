#!/usr/bin/env bash
# Critic round 5: the unit witnesses on trees/critic-r5, each state's src from GLASS_SRC
# (cure5 = the tree's src; r4 and base = states/<tag>/src). Run under guarded --light by the
# caller; each step holds the seat lock the browser steps take.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r5"
O="$R/readings/critic-r5"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
SEAT="$O/.seat"
held=0
take() { until mkdir "$SEAT" 2>/dev/null; do sleep 3; done; held=1; }
give() { if [ "$held" = 1 ]; then rmdir "$SEAT"; held=0; fi; }
trap give EXIT
cp "$O/vitest.critic.config.ts" "$T/"
cp "$O/tests/critic5.test.ts" "$R/readings/critic-r4/tests/critic4.test.ts" "$T/tests/critic5/"
cd "$T"
V="npx vitest run --config vitest.critic.config.ts --maxWorkers=2 --silent=false --reporter=verbose"
U=tests/components/custom/constellation/Constellation.rerender.test.ts
step() {
    local state="$1" out="$2"; shift 2
    if [ "$state" = cure5 ]; then export GLASS_SRC="$T/src"; else export GLASS_SRC="$T/states/$state/src"; fi
    test -d "$GLASS_SRC"
    take
    echo "$(date +%H:%M:%S) unit $state $out"
    $V "$@" > "$O/unit-$out.txt" 2>&1 || true
    give
}
step cure5 cure5 tests/critic5/critic5.test.ts tests/critic5/critic4.test.ts tests/components/custom/constellation/
step r4 r4 tests/critic5/critic5.test.ts tests/critic5/critic4.test.ts "$U"
step base base tests/critic5/critic5.test.ts -t "pinNodeNew|pinNodeSameRest"
echo "$(date +%H:%M:%S) unit done"
