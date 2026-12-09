#!/usr/bin/env bash
# r5-webkit.sh: round 5's one WebKit lock, run as `guarded --exclusive webkit -- r5-webkit.sh`,
# on trees/r5 (a git archive of 659ce29c0 without docs/, its own git root, the round 4 critic's
# browser witness untracked in tests/r5-critic/), once it also holds the seat lock:
# 1. Constellation's browser file and the critic's witness on the cure;
# 2. the new cells and the critic's countDip and pinNodeSame on de601cf13 (the cure's source
#    reversed), the source restored after;
# 3. test:browser in WebKit on the cure, the critic's witness left out.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r5"
O="$R/readings/r5"
LOCK="$O/.seat"
test -d "$T/.git" || exit 2
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T" || exit 2
mkdir -p "$O/head"
echo "$(date +%H:%M:%S) webkit lock held"
until mkdir "$LOCK" 2>/dev/null; do sleep 10; done
restore() {
    git -C "$T" checkout -q HEAD -- src
    git -C "$T" diff --quiet HEAD -- src && echo "$(date +%H:%M:%S) tree src equals the cure"
    rmdir "$LOCK" 2>/dev/null
    echo "$(date +%H:%M:%S) batch end"
}
trap restore EXIT
echo "$(date +%H:%M:%S) seat lock held"
cd "$T" || exit 2
export GLASS_BROWSER=webkit
V="npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose"
C=tests/components/custom/constellation/constellation-rerender.browser.test.ts
X=tests/r5-critic/critic4.browser.test.ts
$V $C $X > "$O/webkit-cure.txt" 2>&1; rc=$?
echo "$(date +%H:%M:%S) constellation webkit cure exit $rc"
git -C "$T" apply -R "$O/fix-src.patch" || exit 3
$V $C $X -t "drops below the pin|named again|countDip|pinNodeSame" > "$O/webkit-head.txt" 2>&1; rc=$?
echo "$(date +%H:%M:%S) constellation webkit de601cf13 exit $rc"
git -C "$T" checkout -q HEAD -- src
git -C "$T" diff --quiet HEAD -- src || exit 3
echo "$(date +%H:%M:%S) src restored"
npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --exclude "tests/r5-critic/**" > "$O/head/test-browser-webkit.txt" 2>&1; rc=$?
echo "$(date +%H:%M:%S) test:browser webkit exit $rc"
