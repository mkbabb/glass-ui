#!/usr/bin/env bash
# btests.sh <engine> <snap>...: the lane's three browser tests in the critic's tree's snapshots
# (trees/c/snap/<snap>, each an archive of one branch: cure, bite = base with the lane's tests,
# bite1120 = v11.2.0 with them), in chromium or webkit. No checkout: the tree stays free.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121/trees/c
E=$1; shift
FILES="tests/styles/dock-static-nested.browser.test.ts tests/components/slider.touch-target.browser.test.ts tests/components/segmented-tabs.caption-floor.browser.test.ts"
for s in "$@"; do
  [ -d "$C/snap/$s/src" ] || { echo "no snap $s"; continue; }
  echo "=== $(date +%T) $E $s"
  ( cd "$C/snap/$s" && GLASS_BROWSER=$E node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=2 --reporter=verbose $FILES 2>&1 ) | grep -E "✓|×|FAIL|Test Files|Tests |Error" | grep -v ARMED | head -60
done
echo "=== $(date +%T) done"
