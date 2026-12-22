#!/bin/bash
# Build seat, round 3, row 4: the exits gate's phone glass cells on one tree.
# Usage: r4leg.sh <tree> <label> <project> [builds]
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$D/trees/$1"; LABEL="$2"; PROJECT="$3"; BUILDS="${4:-}"
test -d "$T"
cd "$T"
G="glass · a phone"
if [ -n "$BUILDS" ]; then
  for b in ${BUILDS//,/ }; do
    echo "== $PROJECT $b $LABEL $(date +%T) on $(git -C "$T" log --oneline -1)"
    WK_BUILD=$b PI_REPORT=$D/build3/logs/$LABEL.$PROJECT-$b.json npx playwright test -c tests-visual/r4.config.ts tests-visual/release-11-1-1.spec.ts -g "$G" --project=$PROJECT --workers=1 || echo "exit $?"
  done
else
  echo "== $PROJECT $LABEL $(date +%T) on $(git -C "$T" log --oneline -1)"
  PI_REPORT=$D/build3/logs/$LABEL.$PROJECT.json npx playwright test -c tests-visual/r4.config.ts tests-visual/release-11-1-1.spec.ts -g "$G" --project=$PROJECT --workers=1 || echo "exit $?"
fi
echo "== done $LABEL $(date +%T)"
