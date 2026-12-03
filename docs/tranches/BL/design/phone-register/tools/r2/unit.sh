#!/usr/bin/env bash
# unit.sh: round 2's units. On the cure: the lane's unit files (the critic's set) with the
# critic's backdrop unit copied in for the run; on the base: the critic's unit alone. The
# copied file is removed on exit. Two workers.
#   guarded --timeout 30 -- tools/r2/unit.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/tools/lib.sh"
CRIT="$PR/critic1/root-lock-backdrop.test.ts"
COPY=tests/components/_shared/critic1-root-lock-backdrop.test.ts
cleanup() { rm -f "$TREES/cure/$COPY" "$TREES/base/$COPY"; }
trap cleanup EXIT
for label in cure base; do
    P="$TREES/$label"; t "$P" rev-parse --short HEAD > /dev/null
    cp "$CRIT" "$P/$COPY"
done
echo "== cure @ $(t "$TREES/cure" rev-parse --short HEAD)"
( cd "$TREES/cure" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/components/_shared tests/components/sheet tests/components/dialog \
    tests/components/expandable-container tests/components/badge.contract.test.ts \
    tests/components/field/forms-seam.test.ts tests/components/button/Button.test.ts \
    tests/components/popover.contract.test.ts \
    tests/styles/typography.test.ts tests/styles/token-graph.test.ts \
    tests/styles/proportion-register.test.ts tests/styles/overlay-plate-available-height.test.ts \
    tests/gates/type-hygiene.test.ts tests/public-surface.spec.ts 2>&1 ) || true
echo "== base @ $(t "$TREES/base" rev-parse --short HEAD): the critic's unit alone"
( cd "$TREES/base" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$COPY" 2>&1 ) || true
