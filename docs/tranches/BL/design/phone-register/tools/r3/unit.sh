#!/usr/bin/env bash
# unit.sh: round 3's units. On the cure: the lane's unit files (the critics' set) with round 1's
# critic's backdrop unit copied in for the run. On round 2's tree: the cure's lock file, copied
# in, so its new cases read against round 2's lock. Copies are removed on exit. Two workers.
#   guarded --timeout 30 -- tools/r3/seat.sh tools/r3/unit.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/tools/lib.sh"
CRIT="$PR/critic1/root-lock-backdrop.test.ts"
COPY=tests/components/_shared/critic1-root-lock-backdrop.test.ts
LOCKT=tests/components/_shared/root-scroll-lock.test.ts
cleanup() { rm -f "$TREES/cure/$COPY"; t "$TREES/r2" checkout -q -- "$LOCKT"; t "$TREES/r2" status --short; }
trap cleanup EXIT
t "$TREES/cure" rev-parse --short HEAD > /dev/null; t "$TREES/r2" rev-parse --short HEAD > /dev/null
cp "$CRIT" "$TREES/cure/$COPY"
echo "== cure @ $(t "$TREES/cure" rev-parse --short HEAD)"
( cd "$TREES/cure" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/components/_shared tests/components/sheet tests/components/dialog \
    tests/components/expandable-container tests/components/badge.contract.test.ts \
    tests/components/field/forms-seam.test.ts tests/components/button/Button.test.ts \
    tests/components/popover.contract.test.ts \
    tests/styles/typography.test.ts tests/styles/token-graph.test.ts \
    tests/styles/proportion-register.test.ts tests/styles/overlay-plate-available-height.test.ts \
    tests/gates/type-hygiene.test.ts tests/public-surface.spec.ts 2>&1 ) || true
echo "== round 2 @ $(t "$TREES/r2" rev-parse --short HEAD): the cure's lock file against round 2's lock"
cp "$TREES/cure/$LOCKT" "$TREES/r2/$LOCKT"
( cd "$TREES/r2" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$LOCKT" 2>&1 ) || true
