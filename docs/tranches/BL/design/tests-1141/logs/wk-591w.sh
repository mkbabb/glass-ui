#!/bin/bash
set -e
cd "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/gate-319aba37e"
echo "== webkit 2287 $(date +%T)"
WK_BUILD=2287 GLASS_UI_DEMO_PORT=5741 PI_REPORT="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/logs/diag591w.webkit-2287.json" npx playwright test -c tests-visual/diag.config.ts tests-visual/zz-diag-1141.spec.ts -g "diag591w" --project=webkit --workers=1 || echo "exit $?"
