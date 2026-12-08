#!/usr/bin/env bash
# The critic's round-2 browser witnesses on its own tree (trees/critic-r2: v11.2.2 without docs/,
# the 39 commits applied by git am, tags base, r1 and cure), with src set to each state by
# git restore and set back to cure on exit. run.sh <chromium|webkit> <state...>
# Run under guarded by the caller (WebKit under --exclusive webkit).
set -euo pipefail
ENGINE="$1"; shift
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r2"
O="$R/readings/critic-r2"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
export GLASS_BROWSER="$ENGINE"
restore() {
    git -C "$T" restore --source=cure --staged --worktree -- src
    git -C "$T" diff --quiet cure -- src
}
trap restore EXIT
cd "$T"
for state in "$@"; do
    git -C "$T" restore --source="$state" --staged --worktree -- src
    git -C "$T" diff --quiet "$state" -- src
    echo "$(date +%H:%M:%S) $ENGINE $state"
    CRITIC_OUT="$O/ha-$ENGINE-$state.json" npx vitest run --config vitest.browser.config.ts --maxWorkers=1 \
        tests/critic2/ha.browser.test.ts > "$O/ha-$ENGINE-$state.txt" 2>&1 || true
    if [ "$state" = cure ]; then
        npx vitest run --config vitest.browser.config.ts --maxWorkers=1 \
            tests/components/_shared/shadow-root.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts \
            > "$O/witness-$ENGINE-$state.txt" 2>&1 || true
    fi
done
echo "$(date +%H:%M:%S) done"
