#!/bin/bash
# Critic, round 1: both feasibility prototypes together (focus handed to the first seat as
# a hover opens the dock, and the dock's own focus drop not read as a leave).
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
C=$D/trees/critic-cure-380ec2b57
L=$D/critic/logs
test -d "$C"
cd "$C"
trap 'git -C "$C" apply -R "$D/critic/proto2-own-drop.patch" 2>/dev/null || true; git -C "$C" apply -R "$D/critic/proto-open-keeps-focus.patch" 2>/dev/null || true' EXIT
git -C "$C" apply "$D/critic/proto-open-keeps-focus.patch"
git -C "$C" apply "$D/critic/proto2-own-drop.patch"
echo "== cure + both prototypes: crit1, crit3, the restated D-1 $(date +%T)"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$L/proto2.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/zz-critic-1141.spec.ts tests-visual/release-10-1-3.spec.ts -g "crit1|crit3|after a clickless, cancel-less" --project=chromium-headless-new --project=coarse-touch --workers=1 || echo "exit $?"
git -C "$C" apply -R "$D/critic/proto2-own-drop.patch"
git -C "$C" apply -R "$D/critic/proto-open-keeps-focus.patch"
trap - EXIT
git -C "$C" status --short -- src
echo "== done $(date +%T)"
