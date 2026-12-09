#!/usr/bin/env bash
# Critic round 4: the browser witnesses on its own tree (trees/critic-r4; tags base = v11.2.2,
# r3 = 80ec2eb80, cure4 = de601cf13), src set to a state by git restore inside each step and set
# back to cure4 after it. run-browser.sh <chromium|webkit> [quick]
# Run under guarded by the caller (WebKit under --exclusive webkit). The two engines' runs share
# the tree, so each step holds a seat lock (mkdir $O/.seat); the WebKit batch takes it once for
# all its steps, and a Chromium step waits while the WebKit batch runs.
set -euo pipefail
ENGINE="$1"; MODE="${2:-all}"
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r4"
O="$R/readings/critic-r4"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
export GLASS_BROWSER="$ENGINE"
SEAT="$O/.seat"
held=0
take() { until mkdir "$SEAT" 2>/dev/null; do sleep 3; done; held=1; }
give() {
    git -C "$T" restore --source=refs/tags/cure4 --staged --worktree -- src
    git -C "$T" diff --quiet refs/tags/cure4 -- src
    if [ "$held" = 1 ]; then rmdir "$SEAT"; held=0; fi
}
cleanup() {
    give
    if [ "$ENGINE" = webkit ]; then rm -f "$O/.wk-running"; fi
    return 0
}
trap cleanup EXIT
mkdir -p "$T/tests/critic4"
cp "$O/tests/critic4.browser.test.ts" "$O/tests/critic4.fixture.ts" "$T/tests/critic4/"
cp "$R/readings/critic-r3/tests/reseed.browser.test.ts" "$R/readings/critic-r3/tests/reseed.fixture.ts" "$T/tests/critic4/"
cd "$T"

V="npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose"
C=tests/components/custom/constellation/constellation-rerender.browser.test.ts
X=tests/critic4/critic4.browser.test.ts
Y=tests/critic4/reseed.browser.test.ts

step() { # step <state> <out> <vitest args...>
    local state="$1" out="$2"; shift 2
    if [ "$ENGINE" = chromium ]; then
        while [ -e "$O/.wk-running" ]; do sleep 5; done
        take
    fi
    git -C "$T" restore --source="refs/tags/$state" --staged --worktree -- src
    git -C "$T" diff --quiet "refs/tags/$state" -- src
    echo "$(date +%H:%M:%S) $ENGINE $state $out"
    $V "$@" > "$O/$ENGINE-$out.txt" 2>&1 || true
    git -C "$T" restore --source=refs/tags/cure4 --staged --worktree -- src
    if [ "$ENGINE" = chromium ]; then give; fi
}

if [ "$ENGINE" = webkit ]; then
    echo "$(date +%H:%M:%S) webkit lock held" > "$O/.wk-running"
    take
fi
if [ "$MODE" = quick ]; then
    step cure4 cure4-critic4-quick "$X"
else
    step cure4 cure4-critic4 "$X"
    step cure4 cure4-r3items "$C" "$Y"
    step r3 r3-critic4 "$X"
    step r3 r3-r3items "$C" "$Y"
    step base base-critic4 "$X" -t "countDip|pinNodeSame"
fi
echo "$(date +%H:%M:%S) $ENGINE done"
