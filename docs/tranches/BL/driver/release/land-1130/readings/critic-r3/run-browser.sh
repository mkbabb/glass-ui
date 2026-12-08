#!/usr/bin/env bash
# Critic round 3: the browser witnesses on its own tree (trees/critic-r3; tags base = v11.2.2,
# r2 = fb3bb470c, cure3 = 80ec2eb80), src set to a state by git restore inside each step and set
# back to cure3 after it. run-browser.sh <chromium|webkit>
# Run under guarded by the caller (WebKit under --exclusive webkit). The two engines' runs share
# the tree, so each step holds a seat lock (mkdir $O/.seat); the WebKit batch takes it once for
# all its steps, and a Chromium step waits while the WebKit batch runs.
set -euo pipefail
ENGINE="$1"
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r3"
O="$R/readings/critic-r3"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
export GLASS_BROWSER="$ENGINE"
SEAT="$O/.seat"
held=0
take() { until mkdir "$SEAT" 2>/dev/null; do sleep 3; done; held=1; }
give() {
    git -C "$T" restore --source=refs/tags/cure3 --staged --worktree -- src
    git -C "$T" diff --quiet refs/tags/cure3 -- src
    if [ "$held" = 1 ]; then rmdir "$SEAT"; held=0; fi
}
cleanup() {
    give
    [ "$ENGINE" = webkit ] && rm -f "$O/.wk-running"
    return 0
}
trap cleanup EXIT
mkdir -p "$T/tests/critic3"
cp "$O/tests/offscreen.browser.test.ts" "$T/tests/critic3/"
cd "$T"

V="npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose"
C=tests/components/custom/constellation/constellation-rerender.browser.test.ts
S=tests/components/_shared/shadow-root.browser.test.ts
X=tests/critic3/offscreen.browser.test.ts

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
    git -C "$T" restore --source=refs/tags/cure3 --staged --worktree -- src
    if [ "$ENGINE" = chromium ]; then give; fi
}

if [ "$ENGINE" = webkit ]; then
    echo "$(date +%H:%M:%S) webkit lock held" > "$O/.wk-running"
    take
fi
step cure3 cure3-constellation "$X" "$C"
step cure3 cure3-trigger "$S" -t "by its trigger"
step r2 r2-constellation "$X" "$C"
step base base-trigger "$S" -t "by its trigger"
step base base-offscreen "$X"
echo "$(date +%H:%M:%S) $ENGINE done"
