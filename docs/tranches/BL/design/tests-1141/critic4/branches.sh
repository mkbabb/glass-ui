#!/bin/bash
# Critic, round 4: the base, round 3's cure, round 4's cure, and rows 1 to 4 in order, as branches of one tree.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
T=$D/trees/c4-cure
test -d "$T/.git"
g() { git -C "$T" -c user.name=critic -c user.email=critic@local "$@"; }
g branch -m base
g checkout -q -b r3 base
g apply --check "$D/build3/cure.patch"; g apply --3way "$D/build3/cure.patch"; g add -A; g commit -qm "round 3 cure"
g checkout -q -b r4 base
g apply --check "$D/cure.patch"; echo "r4 check ok"; g apply --3way "$D/cure.patch"; g add -A; g commit -qm "round 4 cure"
g checkout -q -b rows base
for r in "$D"/rows/1-*.patch "$D"/rows/2-*.patch "$D"/rows/3-*.patch "$D"/rows/4-*.patch; do g apply --check "$r"; g apply --3way "$r"; echo "ok $(basename "$r")"; done
g add -A; g commit -qm rows
echo "rows vs r4:"; g diff --stat r4 rows
echo "base->r4:"; g diff --stat base r4
echo "r3->r4:"; g diff --stat r3 r4
g checkout -q r4
