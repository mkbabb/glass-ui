#!/bin/bash
# Critic, round 4: the base src and round 3's src, each with round 4's tests, as worktrees of c4-cure; v11.3.1 with round 4's 10.1.3 harness.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T=$D/trees/c4-cure
test -d "$T/.git"
g() { git -C "$1" -c user.name=critic -c user.email=critic@local "${@:2}"; }
g "$T" worktree add -q -b bt "$D/trees/c4-bt" base
test -d "$D/trees/c4-bt"
g "$D/trees/c4-bt" checkout r4 -- tests-visual; g "$D/trees/c4-bt" commit -qm "base src, round 4 tests"
g "$T" worktree add -q -b r3t "$D/trees/c4-r3t" r3
test -d "$D/trees/c4-r3t"
g "$D/trees/c4-r3t" checkout r4 -- tests-visual; g "$D/trees/c4-r3t" commit -qm "round 3 src, round 4 tests"
"$D/critic4/mktree.sh" c4-1131 v11.3.1
cp "$T/tests-visual/release-10-1-3/harness.ts" "$D/trees/c4-1131/tests-visual/release-10-1-3/harness.ts"
for t in c4-bt c4-r3t; do echo "$t: $(git -C "$D/trees/$t" diff --stat r4 -- tests-visual | tail -1) / src vs base: $(git -C "$D/trees/$t" diff --stat base -- src | tail -1)"; done
ls -la "$D/trees/c4-bt/node_modules" "$D/trees/c4-1131/node_modules"
