#!/usr/bin/env bash
# runs.sh <chromium|webkit> [contexts]: the round-3 critic's batch for one engine, inside ONE guarded
# call (WebKit under `guarded --exclusive webkit`). In turn, one browser at a time:
#   1. critic3.mjs on base-br (11.2.1), cure (round 2's row) and r3 (round 3's row), unless SKIP_PROBE=1;
#   2. the repo's run-centre and exit-clock browser tests on r3;
#   3. the exit-clock browser test with exitClock.ts taken back to round 2's row, put back after.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
T=$L/trees/k2
E="$1"
O=$L/readings/critic-r3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ -z "$(git -C "$T" status --porcelain --untracked-files=no -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
if [ "$E" = webkit ]; then CTX="${2:-light-390-fine-reduce,dark-1440-fine-reduce,light-390-fine-full}"
else CTX="${2:-light-390-fine-reduce,dark-390-coarse-reduce,dark-1440-fine-reduce,light-1440-fine-full}"; fi
mkdir -p "$O"
cd "$L" || exit 1
if [ "${SKIP_PROBE:-0}" != 1 ]; then
  echo "$(date '+%H:%M:%S') critic3 $E"
  node tools/critic-r3/critic3.mjs "$E" "$O/$E-critic3.json" "$CTX" > "$O/$E-critic3.log" 2>&1 || echo "critic3 exit $?"
fi
if [ "${SKIP_TESTS:-0}" != 1 ]; then
  B="node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1"
  echo "$(date '+%H:%M:%S') browser tests $E"
  (cd "$T" && GLASS_BROWSER="$E" $B tests/components/custom/dock/run-centre.browser.test.ts > "$O/browser-run-centre-$E-r3.log" 2>&1) || true
  (cd "$T" && GLASS_BROWSER="$E" $B tests/composables/motion/exit-clock.browser.test.ts > "$O/browser-exit-clock-$E-r3.log" 2>&1) || true
  F=src/composables/motion/spring/exitClock.ts
  git -C "$T" show "cure:$F" > "$T/$F"
  (cd "$T" && GLASS_BROWSER="$E" $B tests/composables/motion/exit-clock.browser.test.ts > "$O/browser-exit-clock-$E-r2row.log" 2>&1) || true
  git -C "$T" checkout -q HEAD -- "$F"
  git -C "$T" status --porcelain --untracked-files=no -- src
  grep -hE 'Test Files|Tests ' "$O/browser-run-centre-$E-r3.log" "$O/browser-exit-clock-$E-r3.log" "$O/browser-exit-clock-$E-r2row.log"
fi
echo "$(date '+%H:%M:%S') done $E"
