#!/usr/bin/env bash
# runs.sh <chromium|webkit> [contexts]: the round-3 batch for one engine, run inside ONE guarded
# call (WebKit under `guarded --exclusive webkit`). One browser at a time, in turn:
#   1. shadow.mjs on r3-0 (the row as round 2 left it) and r3-1 (the cure), unless SKIP_PROBE=1;
#   2. the repo's two browser tests on the cure (run-centre, exit-clock);
#   3. the exit-clock browser test with exitClock.ts taken back to r3-0's (the base's), put back
#      after.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
T=$L/trees/c1
E="$1"
CTX="${2:-light-390-fine-reduce,dark-1440-fine-reduce,dark-390-fine-full}"
O=$L/readings/r3
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ -z "$(git -C "$T" status --porcelain --untracked-files=no -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$O"
cd "$L" || exit 1
if [ "${SKIP_PROBE:-0}" != 1 ]; then
  echo "$(date '+%H:%M:%S') shadow $E"
  node tools/r3/shadow.mjs "$E" "$O/$E-shadow.json" "$CTX" > "$O/$E-shadow.log" 2>&1 || echo "shadow exit $?"
fi
B="node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1"
echo "$(date '+%H:%M:%S') browser tests $E"
(cd "$T" && GLASS_BROWSER="$E" $B tests/components/custom/dock/run-centre.browser.test.ts > "$O/browser-run-centre-$E-cure.log" 2>&1) || true
(cd "$T" && GLASS_BROWSER="$E" $B tests/composables/motion/exit-clock.browser.test.ts > "$O/browser-exit-clock-$E-cure.log" 2>&1) || true
F=src/composables/motion/spring/exitClock.ts
git -C "$T" show "r3-0:$F" > "$T/$F"
(cd "$T" && GLASS_BROWSER="$E" $B tests/composables/motion/exit-clock.browser.test.ts > "$O/browser-exit-clock-$E-row.log" 2>&1) || true
git -C "$T" checkout -q HEAD -- "$F"
git -C "$T" status --porcelain --untracked-files=no -- src
grep -hE 'Test Files|Tests ' "$O/browser-run-centre-$E-cure.log" "$O/browser-exit-clock-$E-cure.log" "$O/browser-exit-clock-$E-row.log"
echo "$(date '+%H:%M:%S') done $E"
