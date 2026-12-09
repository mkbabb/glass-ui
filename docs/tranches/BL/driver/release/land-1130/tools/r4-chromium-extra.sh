#!/usr/bin/env bash
# r4-chromium-extra.sh: on trees/r4 at the head, in Chromium: the round 3 critic's reseed witness
# (its printed readings on the cure), and round 4's scratch resize probe (readings/r4/tests/,
# copied in and removed after). Run under tools/r4-step.sh and guarded by the caller.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r4"
O="$R/readings/r4"
test -d "$T/.git" || exit 2
git -C "$T" diff --quiet HEAD -- src || exit 3
cp "$O/tests/resize.browser.test.ts" "$T/tests/r4-critic/"
trap 'rm -f "$T/tests/r4-critic/resize.browser.test.ts"' EXIT
cd "$T" || exit 2
npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose \
    tests/r4-critic/reseed.browser.test.ts > "$O/critic-reseed-chromium-cure.txt" 2>&1
echo "critic reseed chromium cure: vitest exit $?"
npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose \
    tests/r4-critic/resize.browser.test.ts > "$O/resize-chromium-head.txt" 2>&1
echo "resize chromium head: vitest exit $?"
