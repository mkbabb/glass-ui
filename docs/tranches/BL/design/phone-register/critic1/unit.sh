#!/usr/bin/env bash
# unit.sh <tree>: the lane's unit files (the lock, the sheet, the dialog, type and surface),
# run in one of the critic's trees with two workers.
set -euo pipefail
PR="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register"
case "$1" in critic1-base|critic1-cure) ;; *) echo "refused: $1" >&2; exit 9 ;; esac
P="$PR/trees/$1"
[ -d "$P/.git" ] && [ "$(git -C "$P" rev-parse --show-toplevel)" = "$P" ]
cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/components/_shared tests/components/sheet tests/components/dialog \
    tests/components/expandable-container tests/components/badge.contract.test.ts \
    tests/components/field/forms-seam.test.ts tests/components/button/Button.test.ts \
    tests/components/popover.contract.test.ts \
    tests/styles/typography.test.ts tests/styles/token-graph.test.ts \
    tests/styles/proportion-register.test.ts tests/styles/overlay-plate-available-height.test.ts \
    tests/gates/type-hygiene.test.ts tests/public-surface.spec.ts 2>&1
