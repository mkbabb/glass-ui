#!/bin/bash
# Critic, round 1: the Chromium legs, one tree at a time.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
B=$D/trees/critic-380ec2b57
C=$D/trees/critic-cure-380ec2b57
L=$D/critic/logs
G="after a clickless, cancel-less|a capture keeps a scrolled run"
test -d "$B" && test -d "$C"
cd "$B"
echo "== base: originals + critic readings $(date +%T)"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/base.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts tests-visual/zz-critic-1141.spec.ts -g "$G|crit1|crit2" --project=chromium-headless-new --project=coarse-touch --workers=1 || echo "exit $?"
cd "$C"
echo "== cure: restated, light and dark-reduce $(date +%T)"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/cure.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts -g "$G" --project=chromium-headless-new --project=coarse-touch --project=chromium-headless-new-dark-reduce --project=coarse-touch-dark-reduce --workers=1 || echo "exit $?"
trap 'git -C "$C" apply -R "$D/plants/p545-touch-press-holds.patch" 2>/dev/null || true' EXIT
git -C "$C" apply "$D/plants/p545-touch-press-holds.patch"
echo "== cure + plant p545 $(date +%T)"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/cure-p545.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/release-10-1-3.spec.ts -g "after a clickless, cancel-less" --project=chromium-headless-new --project=coarse-touch --project=chromium-headless-new-dark-reduce --project=coarse-touch-dark-reduce --workers=1 || echo "exit $?"
git -C "$C" apply -R "$D/plants/p545-touch-press-holds.patch"
trap - EXIT
git -C "$C" status --short -- src
echo "== done $(date +%T)"
