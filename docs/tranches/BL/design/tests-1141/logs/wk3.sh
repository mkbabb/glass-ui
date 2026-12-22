#!/bin/bash
set -e
cd "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/base-789334306"
for b in 2287 2370 2388; do
  echo "== webkit $b $(date +%T)"
  WK_BUILD=$b GLASS_UI_DEMO_PORT=5741 PI_REPORT="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/logs/base.webkit-$b.json" npx playwright test -c tests-visual/diag.config.ts tests-visual/release-10-1-2.spec.ts:538 tests-visual/zz-diag-1141.spec.ts --project=webkit --workers=1 || echo "exit $?"
done
