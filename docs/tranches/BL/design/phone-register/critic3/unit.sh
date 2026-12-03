#!/usr/bin/env bash
# unit.sh: the round 3 critic's units. On trees/critic3-cure, the lane's unit set with round 1's
# critic's backdrop unit copied in for the run. Then, on trees/critic3-base, round 2's lock row
# applied and the cure's lock test copied in, to read which new cases bite on round 2's lock;
# the base tree is put back after (git -C on its checked absolute path). Two workers.
set -euo pipefail
PR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register
C=$PR/trees/critic3-cure; B=$PR/trees/critic3-base
for T in "$C" "$B"; do [ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused $T"; exit 9; }; done
COPY=tests/components/_shared/critic1-root-lock-backdrop.test.ts
LOCKT=tests/components/_shared/root-scroll-lock.test.ts
cleanup() { rm -f "$C/$COPY"; git -C "$B" checkout -q -- .; git -C "$B" clean -fdq -- src tests; git -C "$B" status --short | head -3; git -C "$C" status --short | grep -v '^??' | head -3 || true; }
trap cleanup EXIT
cp "$PR/critic1/root-lock-backdrop.test.ts" "$C/$COPY"
echo "== cure @ $(git -C "$C" rev-parse --short HEAD)"
( cd "$C" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/components/_shared tests/components/sheet tests/components/dialog \
    tests/components/expandable-container tests/components/badge.contract.test.ts \
    tests/components/field/forms-seam.test.ts tests/components/button/Button.test.ts \
    tests/components/popover.contract.test.ts \
    tests/styles/typography.test.ts tests/styles/token-graph.test.ts \
    tests/styles/proportion-register.test.ts tests/styles/overlay-plate-available-height.test.ts \
    tests/gates/type-hygiene.test.ts 2>&1 | tail -25 ) || true
echo "== round 2's lock row on the base, the cure's lock test against it"
git -C "$B" apply "$PR/rows/round2/g-hf-scroll-2.patch"
cp "$C/$LOCKT" "$B/$LOCKT"
( cd "$B" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$LOCKT" 2>&1 | grep -E "✓|✗|×|FAIL|Tests|passed|failed" | head -40 ) || true
echo "== the base's own lock, the cure's lock test against it"
git -C "$B" checkout -q -- .
cp "$C/$LOCKT" "$B/$LOCKT"
( cd "$B" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$LOCKT" 2>&1 | grep -E "Tests|passed|failed|Error" | head -8 ) || true
