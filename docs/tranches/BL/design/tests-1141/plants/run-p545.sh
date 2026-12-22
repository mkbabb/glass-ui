#!/bin/bash
set -e
cd "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/base-789334306"
trap 'git -C "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/base-789334306" apply -R "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/plants/p545-touch-press-holds.patch" 2>/dev/null || true' EXIT
echo "== clean $(date +%T)"
GLASS_UI_DEMO_PORT=5741 PI_REPORT="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/logs/restated545.clean.chromium.json" npx playwright test -c tests-visual/diag.config.ts tests-visual/release-10-1-3.spec.ts tests-visual/zz-diag-1141.spec.ts -g "after a clickless, cancel-less|diag545h · seq-seats4" --project=chromium-headless-new --project=coarse-touch --workers=1 || echo "exit $?"
git -C "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/base-789334306" apply "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/plants/p545-touch-press-holds.patch"
echo "== plant p545 $(date +%T)"
GLASS_UI_DEMO_PORT=5741 PI_REPORT="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/logs/restated545.p545.chromium.json" npx playwright test -c tests-visual/diag.config.ts tests-visual/release-10-1-3.spec.ts -g "after a clickless, cancel-less" --project=chromium-headless-new --project=coarse-touch --workers=1 || echo "exit $?"
