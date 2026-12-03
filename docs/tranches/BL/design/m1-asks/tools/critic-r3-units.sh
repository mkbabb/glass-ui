#!/usr/bin/env bash
# critic-r3-units.sh: the round-3 critic's unit reads in trees/critic-r3, one branch at a
# time (vitest, two workers): the dock and HandMark suites on land (the landing stack: dock-
# and-rail, M-9 and M-10 over dock-frames, M-13's over-cut, M-14), land64 (then B3's row 64),
# m10-asks (M-10 alone, then the rows) and nom10 (M-13.patch and M-14 on the head); then the
# asks' two test files on pre (the landing stack without the asks: RED). Run it whole inside
# one guarded call. It moves only that tree's own HEAD, through git -C on its checked path.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-asks
T=$M/trees/critic-r3
test -d "$T/.git"
SUITES="tests/components/custom/dock tests/components/custom/handmark tests/components/dock"
ASKS_TESTS="tests/components/custom/dock/GlassDock.intent-move.test.ts tests/components/custom/handmark/g-hm-layer.test.ts"
run() { (cd "$T" && node node_modules/vitest/vitest.mjs run "$@" --maxWorkers=2 2>&1 | grep -E 'Test Files|Tests  |FAIL|×' | head -80); }
for b in land land64 m10-asks nom10; do
  git -C "$T" checkout -q -f "$b"
  echo "== $b ($(git -C "$T" log --format=%s base..HEAD | tail -r | tr '\n' ',' | sed 's/,$//'))"
  run $SUITES || true
done
echo "== RED: the asks' two test files on pre (dock-and-rail, M-9 and M-10 over dock-frames; no asks)"
git -C "$T" checkout -q -f pre
git -C "$T" checkout land -- $ASKS_TESTS
run $ASKS_TESTS || true
git -C "$T" checkout -q -f base
git -C "$T" status --short | head -5
