#!/bin/bash
# Build seat, round 2: the dock regression set in chromium-headless-new on a tree.
# Usage: run-regress.sh <tree> <label>
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$1"; LABEL="$2"
test -d "$T"
cd "$T"
echo "== regress $LABEL $(date +%T) on $(git -C "$T" log --oneline -1)"
GLASS_UI_DEMO_PORT=5747 PI_REPORT=$D/build2/logs/$LABEL.a.json npx playwright test -c tests-visual/b2.config.ts tests-visual/release-10-1-1.spec.ts tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts tests-visual/release-10-1-4.spec.ts tests-visual/release-10-1-5.spec.ts --project=chromium-headless-new --workers=1 || echo "exit $?"
GLASS_UI_DEMO_PORT=5747 PI_REPORT=$D/build2/logs/$LABEL.b.json npx playwright test -c tests-visual/b2.config.ts tests-visual/release-11-0-1.spec.ts tests-visual/release-11-0-2.spec.ts tests-visual/release-11-1-1.spec.ts -g "[Dd]ock" --project=chromium-headless-new --workers=1 || echo "exit $?"
echo "== done $(date +%T)"
