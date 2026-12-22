#!/bin/bash
set -e
cd "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/gate-319aba37e"
for b in 2287 2370; do
  echo "== webkit $b $(date +%T)"
  WK_BUILD=$b GLASS_UI_DEMO_PORT=5741 PI_REPORT="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/logs/diag591bare2.webkit-$b.json" npx playwright test -c tests-visual/diag.config.ts tests-visual/zz-diag-1141.spec.ts -g "diag591bare2" --project=webkit --workers=1 || echo "exit $?"
done
