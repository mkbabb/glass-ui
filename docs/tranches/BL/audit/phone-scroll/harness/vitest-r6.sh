#!/usr/bin/env bash
# vitest-r6.sh <tree> <log>: the sixth pass's unit suites on one tree (round 4 of the
# cure): the fifth pass's set and the root lock's new file, vitest with 2 workers.
# Under the guard: guarded --timeout 30 -- ./vitest-r6.sh <tree> <log>
set -uo pipefail
cd "$(dirname "$0")"
HERE="$(pwd)"
cd "$1"
NEW=""
[ -f tests/components/_shared/overlay-outside.test.ts ] && NEW="tests/components/_shared/overlay-outside.test.ts tests/composables/motion/exit-clock.test.ts tests/components/_shared/root-scroll-lock.test.ts"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
  tests/components/dialog tests/components/menu tests/components/command \
  tests/components/select tests/components/sheet tests/components/_shared/menu \
  tests/composables/motion \
  tests/components/expandable-container.contract.test.ts tests/components/select.contract.test.ts \
  tests/components/popover.contract.test.ts tests/components/command.contract.test.ts \
  tests/components/custom/dock/GlassDock.seat-floats-portal.test.ts \
  tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts \
  tests/components/custom/dock/GlassDock.posture.test.ts \
  tests/components/custom/dock/g-dock-seat-rule.test.ts \
  tests/components/custom/dock/dock-trigger-subpath.test.ts \
  tests/composables/useKeyboardShortcuts.test.ts $NEW > "$HERE/$2" 2>&1
echo "vitest rc=$?" >> "$HERE/$2"
