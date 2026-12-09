#!/usr/bin/env bash
# Critic round 5: the browser witnesses on its own tree (trees/critic-r5: v11.2.2 without docs/,
# the 54 commits applied by git am; tags base = v11.2.2, r4 = de601cf13, cure5 = 14698ffe7). The
# tree's src stays at cure5; r4's and base's src are git archives in states/<tag>/src, and each
# witness builds its page from GLASS_SRC. run-browser.sh <chromium|webkit>
# Run under guarded by the caller (WebKit under --exclusive webkit). Each step holds the seat
# lock (mkdir $O/.seat), so the two engines' steps never overlap.
set -euo pipefail
ENGINE="$1"
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r5"
O="$R/readings/critic-r5"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
git -C "$T" diff --quiet refs/tags/cure5 -- src
export GLASS_BROWSER="$ENGINE"
SEAT="$O/.seat"
held=0
take() { until mkdir "$SEAT" 2>/dev/null; do sleep 3; done; held=1; }
give() { if [ "$held" = 1 ]; then rmdir "$SEAT"; held=0; fi; }
trap give EXIT
cd "$T"

V="npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism --silent=false --reporter=verbose"
H=tests/critic5/head-rerender.browser.test.ts
X4=tests/critic5/critic4.browser.test.ts
X5=tests/critic5/critic5.browser.test.ts

step() { # step <state> <out> <vitest args...>
    local state="$1" out="$2"; shift 2
    if [ "$state" = cure5 ]; then export GLASS_SRC="$T/src"; else export GLASS_SRC="$T/states/$state/src"; fi
    test -d "$GLASS_SRC"
    take
    echo "$(date +%H:%M:%S) $ENGINE $state $out"
    $V "$@" > "$O/$ENGINE-$out.txt" 2>&1 || true
    give
}

step cure5 cure5-critic5 "$X5"
step cure5 cure5-head "$H"
step cure5 cure5-critic4 "$X4" -t "countDip|pinNodeSame"
step r4 r4-critic5 "$X5"
step r4 r4-head "$H" -t "drops below the pin|named again"
step r4 r4-critic4 "$X4" -t "countDip|pinNodeSame"
step base base-critic5 "$X5" -t "pinNodeNew|pinNodeSameRest"
echo "$(date +%H:%M:%S) $ENGINE done"
