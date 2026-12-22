#!/bin/bash
# Critic, round 4: a feasibility plant on the cure (never a row): readRest waits while a
# hand, a settle or a glide owns the run, as a worktree of c4-cure.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T=$D/trees/c4-cure
test -d "$T/.git"
g() { git -C "$1" -c user.name=critic -c user.email=critic@local "${@:2}"; }
g "$T" worktree add -q -b fix "$D/trees/c4-fix" r4
test -d "$D/trees/c4-fix"
g "$D/trees/c4-fix" apply --check "$D/critic4/plant-rest-waits.patch"
g "$D/trees/c4-fix" apply "$D/critic4/plant-rest-waits.patch"
g "$D/trees/c4-fix" commit -qam "plant: readRest waits"
g "$D/trees/c4-fix" diff --stat r4
