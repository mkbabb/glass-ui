#!/bin/bash
# Critic, round 1: the dark and Reduce Motion copies read as such on the page.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
C=$D/trees/critic-cure-380ec2b57
test -d "$C"
cd "$C"
GLASS_UI_DEMO_PORT=5743 PI_REPORT=$D/critic/logs/media.chromium.json npx playwright test -c tests-visual/critic.config.ts tests-visual/zz-critic-1141.spec.ts -g "crit1 · escape then hover \(mouse, as-is\)" --project=chromium-headless-new-dark-reduce --project=coarse-touch-dark-reduce --workers=1 || echo "exit $?"
