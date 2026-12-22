#!/bin/bash
set -e
cd "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/trees/gate-380ec2b57"
for b in 2287 2370; do
  echo "== webkit $b $(date +%T)"
  WK_BUILD=$b GLASS_UI_DEMO_PORT=5741 PI_REPORT="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141/logs/gate2.webkit-$b.json" npx playwright test -c tests-visual/diag.config.ts tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts -g "a capture keeps a scrolled run|after a clickless, cancel-less|a focus after a clickless touch press" --project=webkit --workers=1 || echo "exit $?"
done
