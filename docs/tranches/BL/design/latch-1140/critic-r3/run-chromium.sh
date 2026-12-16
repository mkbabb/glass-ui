#!/usr/bin/env bash
# run-chromium.sh: in Chromium, one browser each, one after another: the lane's witness,
# every cell, on the critic's build of round 3's cure (trees/kdist-cure); the round-3
# attacks and the lane's witness, every cell, on the trial (trees/kdist-t3). Run under
# the guard.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/critic-r3 || exit 2
echo "== $(date +%T) witness r3 cure chromium"
node witness.mjs --dist ../trees/kdist-cure --engine chromium --label replica-r3 2>&1 | tail -2
echo "== $(date +%T) attack3 trial chromium"
node attack3.mjs --dist ../trees/kdist-t3 --engine chromium --label attack3-t3 2>&1 | cut -c1-300
echo "== $(date +%T) witness trial chromium"
node witness.mjs --dist ../trees/kdist-t3 --engine chromium --label trial-witness 2>&1 | tail -2
echo "== $(date +%T) done"
