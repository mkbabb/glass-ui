#!/usr/bin/env bash
# r4-chromium-r2.sh: Constellation's browser file and the round 3 critic's reseed witness in
# Chromium on trees/r4 set to round 2's head (the re-pin step's source reversed, then the field
# clock's), the source restored after. Run under tools/r4-step.sh and guarded by the caller.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r4"
O="$R/readings/r4"
test -d "$T/.git" || exit 2
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T" || exit 2
git -C "$T" diff --quiet HEAD -- src || exit 3
trap 'git -C "$T" checkout -q HEAD -- src; git -C "$T" diff --quiet HEAD -- src && echo "$(date +%H:%M:%S) src restored"' EXIT
git -C "$T" apply -R "$O/fix-src.patch" || exit 4
git -C "$T" apply -R "$R/readings/r3/fix-src.patch" || exit 4
cd "$T" || exit 2
npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose \
    tests/components/custom/constellation/constellation-rerender.browser.test.ts tests/r4-critic/reseed.browser.test.ts \
    > "$O/cbrowser-chromium-r2head.txt" 2>&1
echo "$(date +%H:%M:%S) constellation chromium r2head exit $?"
