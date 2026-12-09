#!/usr/bin/env bash
# Critic round 4: the unit witnesses on its own tree (trees/critic-r4: v11.2.2 without docs/, the
# 50 commits applied by git am; tags base, r3 = 80ec2eb80, cure4 = de601cf13), with src set to a
# state by git restore and set back to cure4 on exit. run-unit.sh <state...>
# Run under guarded --light by the caller.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r4"
O="$R/readings/critic-r4"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
restore() {
    git -C "$T" restore --source=refs/tags/cure4 --staged --worktree -- src
    git -C "$T" diff --quiet refs/tags/cure4 -- src
}
trap restore EXIT
mkdir -p "$T/tests/critic4"
cp "$O/tests/critic4.test.ts" "$T/tests/critic4/"
cp "$R/readings/critic-r3/tests/critic3.test.ts" "$T/tests/critic4/"
cd "$T"
for state in "$@"; do
    git -C "$T" restore --source="refs/tags/$state" --staged --worktree -- src
    git -C "$T" diff --quiet "refs/tags/$state" -- src
    echo "$(date +%H:%M:%S) unit $state"
    files="tests/critic4/critic4.test.ts tests/critic4/critic3.test.ts"
    if [ "$state" != base ]; then files="$files tests/components/custom/constellation/Constellation.rerender.test.ts"; fi
    npx vitest run --maxWorkers=2 --silent=false --reporter=verbose $files > "$O/unit-$state.txt" 2>&1 || true
done
echo "$(date +%H:%M:%S) done"
