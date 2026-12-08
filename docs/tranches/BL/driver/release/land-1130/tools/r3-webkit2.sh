#!/usr/bin/env bash
# r3-webkit2.sh: round 3's second WebKit lock, run as `guarded --exclusive webkit -- r3-webkit2.sh`:
# the shadow-root witness on trees/r3 at the head, after its fade cells took the trigger mode.
# It takes the seat lock once it holds the WebKit lock.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r3"
LOCK="$R/readings/r3/.seat"
test -d "$T/.git" || exit 2
echo "$(date +%H:%M:%S) webkit lock held"
until mkdir "$LOCK" 2>/dev/null; do sleep 10; done
trap 'rmdir "$LOCK" 2>/dev/null' EXIT
echo "$(date +%H:%M:%S) seat lock held"
cd "$T" || exit 2
GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 \
    tests/components/_shared/shadow-root.browser.test.ts > "$R/readings/r3/head/shadow-root-webkit.txt" 2>&1
echo "$(date +%H:%M:%S) shadow-root webkit exit $?"
