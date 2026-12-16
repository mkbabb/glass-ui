#!/usr/bin/env bash
# run-webkit.sh: in Playwright WebKit, one browser each, one after another: the round-2
# attacks and the lane's witness on the critic's build of the cure (trees/kdist-cure),
# then the same on the trial (trees/kdist-trial). Run under guarded --exclusive webkit.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/critic-r2 || exit 2
echo "== $(date +%T) attack2 cure webkit"
node attack2.mjs --dist ../trees/kdist-cure --engine webkit --label attack2 2>&1 | cut -c1-500
echo "== $(date +%T) witness cure webkit"
node witness.mjs --dist ../trees/kdist-cure --engine webkit --label replica 2>&1 | tail -1
echo "== $(date +%T) attack2 trial webkit"
node attack2.mjs --dist ../trees/kdist-trial --engine webkit --label trial-attack2 2>&1 | cut -c1-500
echo "== $(date +%T) witness trial webkit"
node witness.mjs --dist ../trees/kdist-trial --engine webkit --label trial-witness 2>&1 | tail -1
echo "== $(date +%T) done"
