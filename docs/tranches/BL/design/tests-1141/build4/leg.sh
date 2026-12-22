#!/bin/bash
# Build seat, round 4: one leg on one tree.
# Usage: leg.sh <tree> <label> <engine> <builds|-> <projects> <grep>
# engine: webkit (WK_BUILD per build) or chromium. projects: comma list.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$D/trees/$1"; LABEL="$2"; ENGINE="$3"; BUILDS="$4"; PROJECTS="$5"; G="$6"
test -d "$T"
cd "$T"
P=""
for p in ${PROJECTS//,/ }; do P="$P --project=$p"; done
SPECS="tests-visual/release-10-1-2.spec.ts tests-visual/release-10-1-3.spec.ts tests-visual/zz-b4-1141.spec.ts"
if [ "$ENGINE" = webkit ]; then
  for b in ${BUILDS//,/ }; do
    echo "== webkit $b $LABEL $(date +%T) on $(git -C "$T" log --oneline -1) $(git -C "$T" diff --stat -- src | tail -1)"
    WK_BUILD=$b PI_REPORT=$D/build4/logs/$LABEL.webkit-$b.json npx playwright test -c tests-visual/b4.config.ts $SPECS -g "$G" $P --workers=1 || echo "exit $?"
  done
else
  echo "== chromium $LABEL $(date +%T) on $(git -C "$T" log --oneline -1) $(git -C "$T" diff --stat -- src | tail -1)"
  PI_REPORT=$D/build4/logs/$LABEL.chromium.json npx playwright test -c tests-visual/b4.config.ts $SPECS -g "$G" $P --workers=1 || echo "exit $?"
fi
echo "== done $LABEL $(date +%T)"
