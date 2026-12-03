#!/usr/bin/env bash
# r3-units.sh [tree] [branches] [pre]: the dock and HandMark suites on each branch of a
# round-3 tree (default trees/r3: m13-m14, m10-m13-m14, land), one branch at a time (vitest,
# two workers), then the asks' test files on the landing stack without the asks (default
# branch ports; RED). Run it whole inside one guarded call. It moves only that tree's own
# HEAD, through git -C on its checked absolute path.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-asks
T=$M/trees/${1:-r3}
test -d "$T/.git"
SUITES="tests/components/custom/dock tests/components/custom/handmark tests/components/dock"
ASKS_TESTS="tests/components/custom/dock/GlassDock.intent-move.test.ts tests/components/custom/handmark/g-hm-layer.test.ts"
run() { (cd "$T" && node node_modules/vitest/vitest.mjs run "$@" --maxWorkers=2 2>&1 | grep -E 'Test Files|Tests  |FAIL|×|✗' | head -60); }
for b in ${2:-m13-m14 m10-m13-m14 land}; do
  git -C "$T" checkout -q -f "$b"
  echo "== $b ($(git -C "$T" log --format=%s base..HEAD | tail -r | tr '\n' ',' | sed 's/,$//'))"
  run $SUITES
done
PRE=${3:-ports}
echo "== RED: the asks' two test files on the landing stack without the asks (branch $PRE)"
git -C "$T" checkout -q -f "$PRE"
git -C "$T" checkout land -- $ASKS_TESTS
run $ASKS_TESTS || true
git -C "$T" checkout -q -f land
git -C "$T" status --short | head -5
