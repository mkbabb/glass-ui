#!/bin/bash
# Build seat, round 2: the cells that failed on the cure, read on the base src.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T=$D/trees/base-380ec2b57
test -d "$T"
cd "$T"
echo "== regress-base $(date +%T) on $(git -C "$T" log --oneline -1)"
GLASS_UI_DEMO_PORT=5747 PI_REPORT=$D/build2/logs/regress.base.a.json npx playwright test -c tests-visual/b2.config.ts tests-visual/release-10-1-1.spec.ts tests-visual/release-10-1-5.spec.ts --project=chromium-headless-new --workers=1 -g "O-102\(6\) · a tooltip|g3 the Slider thumb|c1 a value mark|c4 desktop|c4 coarse 390|e2 at|e3 at|e4 at|k3 at 320|m3 O-167" || echo "exit $?"
GLASS_UI_DEMO_PORT=5747 PI_REPORT=$D/build2/logs/regress.base.b.json npx playwright test -c tests-visual/b2.config.ts tests-visual/release-11-0-2.spec.ts --project=chromium-headless-new --workers=1 -g "hold · a keep-dock-open Popover" || echo "exit $?"
echo "== done $(date +%T)"
