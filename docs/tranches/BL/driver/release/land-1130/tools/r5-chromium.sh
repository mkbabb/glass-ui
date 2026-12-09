#!/usr/bin/env bash
# r5-chromium.sh: round 5's Chromium readings on trees/r5, each step through r5-step.sh (the
# seat lock), each vitest call under guarded:
# 1. Constellation's browser file and the round 4 critic's witness on the cure;
# 2. the new cells and the critic's countDip and pinNodeSame on de601cf13 (the cure's source
#    reversed inside the step and restored after it);
# 3. test:browser in Chromium on the cure, the critic's witness left out.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r5"
O="$R/readings/r5"
test -d "$T/.git" || exit 2
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T" || exit 2
cd "$T" || exit 2
export GLASS_BROWSER=chromium
G="$HOME/.claude/guard/guarded --timeout 30 --"
V="npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose"
C=tests/components/custom/constellation/constellation-rerender.browser.test.ts
X=tests/r5-critic/critic4.browser.test.ts
"$R/tools/r5-step.sh" chromium-cure bash -c "$G $V $C $X > '$O/chromium-cure.txt' 2>&1"
"$R/tools/r5-step.sh" chromium-de601cf13 bash -c "set -e; git -C '$T' diff --quiet HEAD -- src; git -C '$T' apply -R '$O/fix-src.patch'; $G $V $C $X -t 'drops below the pin|named again|countDip|pinNodeSame' > '$O/chromium-head.txt' 2>&1 || true; git -C '$T' checkout -q HEAD -- src; git -C '$T' diff --quiet HEAD -- src"
"$R/tools/r5-step.sh" chromium-test-browser bash -c "$G npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --exclude 'tests/r5-critic/**' > '$O/head/test-browser-chromium.txt' 2>&1"
echo "$(date +%H:%M:%S) chromium done"
