#!/bin/bash
# Build seat, round 4: the dock regression set in chromium-headless-new on a tree, one
# spec per guarded call and seat-lock hold, so a queued WebKit call waits for one spec at most.
# Usage: regress.sh <tree> <label> [specs...]
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T="$D/trees/$1"; LABEL="$2"; shift 2
test -d "$T"
SPECS="${@:-release-10-1-1 release-10-1-2 release-10-1-3 release-10-1-4 release-10-1-5 release-11-dock}"
for s in $SPECS; do
  if [ "$s" = release-11-dock ]; then
    FILES="tests-visual/release-11-0-1.spec.ts tests-visual/release-11-0-2.spec.ts tests-visual/release-11-1-1.spec.ts"; G="[Dd]ock"
  else
    FILES="tests-visual/$s.spec.ts"; G="."
  fi
  echo "== regress $LABEL $s $(date +%T) on $(git -C "$T" log --oneline -1)"
  ~/.claude/guard/guarded --timeout 25 --cpu-cores 0 -- /opt/homebrew/bin/flock $D/build4/seat.lock bash -c "cd '$T' && PI_REPORT=$D/build4/logs/$LABEL.$s.json npx playwright test -c tests-visual/b4.config.ts $FILES -g '$G' --project=chromium-headless-new --workers=1" || echo "exit $?"
done
echo "== done $LABEL $(date +%T)"
