#!/bin/bash
# Build seat, round 2: WebKit legs on a tree, 2287 then 2370, the webkit project and its
# dark, Reduce Motion copy. Usage: run-webkit.sh <tree> <label> <grep> [specs...]
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$1"; LABEL="$2"; G="$3"; shift 3
test -d "$T"
cd "$T"
for b in ${WK_BUILDS:-2287 2370}; do
  echo "== webkit $b $LABEL $(date +%T) on $(git -C "$T" log --oneline -1)"
  WK_BUILD=$b GLASS_UI_DEMO_PORT=5747 PI_REPORT=$D/build2/logs/$LABEL.webkit-$b.json npx playwright test -c tests-visual/b2.config.ts "$@" -g "$G" --project=webkit --project=webkit-dark-reduce --workers=1 || echo "exit $?"
done
echo "== done $(date +%T)"
