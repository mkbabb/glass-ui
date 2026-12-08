#!/usr/bin/env bash
# Critic round 3: the unit witnesses on its own tree (trees/critic-r3: v11.2.2 without docs/, the
# 44 commits applied by git am; tags base, r2 = fb3bb470c, cure3 = 80ec2eb80), with src set to a
# state by git restore and set back to cure3 on exit. run-unit.sh <state...>
# Run under guarded --light by the caller.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/critic-r3"
O="$R/readings/critic-r3"
test -d "$T/.git"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
restore() {
    git -C "$T" restore --source=refs/tags/cure3 --staged --worktree -- src
    git -C "$T" diff --quiet refs/tags/cure3 -- src
}
trap restore EXIT
mkdir -p "$T/tests/critic3"
cp "$O/tests/critic3.test.ts" "$T/tests/critic3/"
cp "$R/readings/critic-r2/tests/pause-drift.test.ts" "$T/tests/critic3/"
cp "$R/readings/critic-r1/tests/drift-dur.test.ts" "$T/tests/critic3/"
cd "$T"
for state in "$@"; do
    git -C "$T" restore --source="refs/tags/$state" --staged --worktree -- src
    git -C "$T" diff --quiet "refs/tags/$state" -- src
    echo "$(date +%H:%M:%S) unit $state"
    files="tests/critic3/critic3.test.ts tests/critic3/pause-drift.test.ts tests/critic3/drift-dur.test.ts"
    if [ "$state" != base ]; then files="$files tests/components/custom/constellation"; fi
    npx vitest run --maxWorkers=2 $files > "$O/unit-$state.txt" 2>&1 || true
done
echo "$(date +%H:%M:%S) done"
