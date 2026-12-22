#!/bin/bash
# Critic, round 1: the hover cell's fold with focus left on the folded face or blurred,
# then the same with a feasibility prototype that hands that focus to the first seat.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
C=$D/trees/critic-cure-380ec2b57
L=$D/critic/logs
test -d "$C"
cd "$C"
echo "== cure: crit3 $(date +%T)"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/crit3.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/zz-critic-1141.spec.ts -g "crit3" --project=chromium-headless-new --project=coarse-touch --workers=1 || echo "exit $?"
trap 'git -C "$C" apply -R "$D/critic/proto-open-keeps-focus.patch" 2>/dev/null || true' EXIT
git -C "$C" apply "$D/critic/proto-open-keeps-focus.patch"
echo "== cure + prototype: crit1, crit3 and the restated D-1 $(date +%T)"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/proto.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/zz-critic-1141.spec.ts tests-visual/release-10-1-3.spec.ts -g "crit1|crit3|after a clickless, cancel-less" --project=chromium-headless-new --project=coarse-touch --workers=1 || echo "exit $?"
git -C "$C" apply -R "$D/critic/proto-open-keeps-focus.patch"
trap - EXIT
git -C "$C" status --short -- src
echo "== done $(date +%T)"
