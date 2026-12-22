#!/bin/bash
# Build seat, round 2: one Chromium leg on a tree, both projects and their dark,
# Reduce Motion copies. Usage: run-chromium.sh <tree> <label> <grep> [specs...]
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$1"; LABEL="$2"; G="$3"; shift 3
test -d "$T"
cd "$T"
echo "== chromium $LABEL $(date +%T) on $(git -C "$T" log --oneline -1)"
GLASS_UI_DEMO_PORT=5747 PI_REPORT=$D/build2/logs/$LABEL.chromium.json npx playwright test -c tests-visual/b2.config.ts "$@" -g "$G" --project=chromium-headless-new --project=coarse-touch --project=chromium-headless-new-dark-reduce --project=coarse-touch-dark-reduce --workers=1 || echo "exit $?"
echo "== done $(date +%T)"
