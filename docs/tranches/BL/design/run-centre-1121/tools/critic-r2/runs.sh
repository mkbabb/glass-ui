#!/usr/bin/env bash
# runs.sh <chromium|webkit>: the round-2 critic's batch for one engine, run inside ONE guarded
# call (WebKit under `guarded --exclusive webkit`). In turn, one browser at a time:
#   1. critic2.mjs, the critic's own cells (base and row);
#   2. probe2-k2.mjs, the lane's round-2 cells on the critic's builds (base and row);
#   3. mark-k2.mjs, the lane's plate cells (base and row);
#   4. the repo's run-centre browser test on the row, then on the base's run.css (put back after).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
T=$L/trees/k2
E="$1"
O=$L/readings/critic-r2
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
mkdir -p "$O"
cd "$L" || exit 1
if [ "$E" = webkit ]; then
  MINE=light-390-fine-reduce,dark-390-fine-full,dark-1440-fine-reduce,light-1440-fine-full
  LANE=light-390-fine-full,light-360-fine-reduce,dark-1440-fine-full
  MARK=light-1440-fine-full,dark-390-fine-full
else
  MINE=light-390-fine-reduce,dark-390-coarse-full,dark-1440-fine-reduce,light-1440-fine-full,light-390-coarse-reduce
  LANE=dark-390-coarse-full,light-360-fine-reduce,dark-375-coarse-full,dark-1440-fine-full
  MARK=light-1440-fine-full,dark-390-coarse-full
fi
echo "$(date '+%H:%M:%S') critic2 $E"
TREES=base,row node tools/critic-r2/critic2.mjs "$E" "$O/$E-critic2.json" "$MINE" > "$O/$E-critic2.log" 2>&1 || echo "critic2 exit $?"
echo "$(date '+%H:%M:%S') probe2-k2 $E"
TREES=base,row node tools/critic-r2/probe2-k2.mjs "$E" "$O/$E-probe2.json" "$LANE" > "$O/$E-probe2.log" 2>&1 || echo "probe2 exit $?"
echo "$(date '+%H:%M:%S') mark-k2 $E"
TREES=base,row node tools/critic-r2/mark-k2.mjs "$E" "$O/$E-mark.json" "$MARK" > "$O/$E-mark.log" 2>&1 || echo "mark exit $?"
echo "$(date '+%H:%M:%S') browser test $E"
F=src/components/dock/styles/run.css
(cd "$T" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 tests/components/custom/dock/run-centre.browser.test.ts > "$O/browser-$E-row.log" 2>&1) || true
git -C "$T" show "base:$F" > "$T/$F"
(cd "$T" && GLASS_BROWSER="$E" node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1 tests/components/custom/dock/run-centre.browser.test.ts > "$O/browser-$E-base.log" 2>&1) || true
git -C "$T" checkout -q HEAD -- "$F"
git -C "$T" status --porcelain -- src
echo "$(date '+%H:%M:%S') done $E"
