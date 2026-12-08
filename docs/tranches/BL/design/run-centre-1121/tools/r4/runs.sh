#!/usr/bin/env bash
# runs.sh <chromium|webkit> [contexts]: round 4's batch for one engine, run inside ONE guarded call
# (WebKit under `guarded --exclusive webkit`). In turn, one browser at a time:
#   1. probe4.mjs (hold at 80 and 120 ms, and press) on base3 (11.2.1), row-r3 (round 3's row) and
#      r4-1 (the cure), each in the document and in a shadow root, unless SKIP_PROBE=1;
#   2. the repo's run-press, run-centre and exit-clock browser tests on r4-1;
#   3. run-press with useDockRun.ts taken back to round 3's row (the red), put back after.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
T=$L/trees/c1
E="$1"
O=$L/readings/r4
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ "$(git -C "$T" branch --show-current)" = r4 ] || { echo "tree not on r4"; exit 1; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
CTX="${2:-light-390-fine-full,light-390-fine-reduce,dark-1440-fine-full,dark-1440-fine-reduce}"
mkdir -p "$O"
cd "$L" || exit 1
if [ "${SKIP_PROBE:-0}" != 1 ]; then
  echo "$(date '+%H:%M:%S') probe4 $E"
  node tools/r4/probe4.mjs "$E" "$O/$E-probe4.json" "$CTX" > "$O/$E-probe4.log" 2>&1 || echo "probe4 exit $?"
  python3 tools/r4/sum4.py "$O/$E-probe4.json" > "$O/$E-probe4-summary.txt" 2>&1 || true
fi
if [ "${SKIP_TESTS:-0}" != 1 ]; then
  B="node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1"
  echo "$(date '+%H:%M:%S') browser tests $E"
  for t in run-press run-centre; do
    (cd "$T" && GLASS_BROWSER="$E" $B "tests/components/custom/dock/$t.browser.test.ts" > "$O/browser-$t-$E-r4.log" 2>&1) || true
  done
  (cd "$T" && GLASS_BROWSER="$E" $B tests/composables/motion/exit-clock.browser.test.ts > "$O/browser-exit-clock-$E-r4.log" 2>&1) || true
  F=src/components/dock/composables/useDockRun.ts
  git -C "$T" show "row-r3:$F" > "$T/$F"
  (cd "$T" && GLASS_BROWSER="$E" $B tests/components/custom/dock/run-press.browser.test.ts > "$O/browser-run-press-$E-row3.log" 2>&1) || true
  git -C "$T" checkout -q HEAD -- "$F"
  git -C "$T" status --porcelain --untracked-files=no -- src
  for f in "$O"/browser-*-"$E"-r4.log "$O/browser-run-press-$E-row3.log"; do echo "$(basename "$f"):"; grep -hE 'Test Files|Tests ' "$f"; done
fi
echo "$(date '+%H:%M:%S') done $E"
