#!/bin/bash
# Critic, round 4: one leg on one tree.
# Usage: leg.sh <tree> <label> <engine> <builds|-> <projects> <grep> <spec>...
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$D/trees/$1"; LABEL="$2"; ENGINE="$3"; BUILDS="$4"; PROJECTS="$5"; G="$6"; shift 6
test -d "$T"
cp "$D/critic4/c4.config.ts" "$D/critic4/zz-c4-1141.spec.ts" "$T/tests-visual/"
cp "$D/critic4/vite.c4.config.ts" "$T/"
mkdir -p "$T/tests-visual/zz-c4" && cp "$D/critic4/zz-c4/harness.html" "$D/critic4/zz-c4/harness.ts" "$T/tests-visual/zz-c4/"
cd "$T"
P=""
for p in ${PROJECTS//,/ }; do P="$P --project=$p"; done
SPECS=""
for s in "$@"; do SPECS="$SPECS tests-visual/$s"; done
if [ "$ENGINE" = webkit ]; then
  for b in ${BUILDS//,/ }; do
    echo "== webkit $b $LABEL $(date +%T) on $(git -C "$T" log --oneline -1) $(git -C "$T" status --short -- src | wc -l | tr -d ' ') src changes"
    WK_BUILD=$b PI_REPORT=$D/critic4/logs/$LABEL.webkit-$b.json npx playwright test -c tests-visual/c4.config.ts $SPECS -g "$G" $P --workers=1 || echo "exit $?"
  done
else
  echo "== chromium $LABEL $(date +%T) on $(git -C "$T" log --oneline -1) $(git -C "$T" status --short -- src | wc -l | tr -d ' ') src changes"
  PI_REPORT=$D/critic4/logs/$LABEL.chromium.json npx playwright test -c tests-visual/c4.config.ts $SPECS -g "$G" $P --workers=1 || echo "exit $?"
fi
echo "== done $LABEL $(date +%T)"
