#!/usr/bin/env bash
# run.sh <engine>: in one engine, one browser each, one after another: the round-3
# attacks on the critic's builds of round 3's cure (trees/kdist-cure), round 2's
# (trees/kdist-trial, the red side) and the trial (trees/kdist-t3); then the lane's
# witness, every cell, on the cure and on the trial. Run under the guard; WebKit under
# --exclusive webkit.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/critic-r3 || exit 2
E="$1"
for b in cure:r3 trial:r2 t3:t3; do
    echo "== $(date +%T) attack3 ${b##*:} $E"
    node attack3.mjs --dist "../trees/kdist-${b%%:*}" --engine "$E" --label "attack3-${b##*:}" 2>&1 | cut -c1-300
done
echo "== $(date +%T) witness r3 cure $E"
node witness.mjs --dist ../trees/kdist-cure --engine "$E" --label replica-r3 2>&1 | tail -1 | cut -c1-200
echo "== $(date +%T) witness trial $E"
node witness.mjs --dist ../trees/kdist-t3 --engine "$E" --label trial-witness 2>&1 | tail -1 | cut -c1-200
echo "== $(date +%T) done"
