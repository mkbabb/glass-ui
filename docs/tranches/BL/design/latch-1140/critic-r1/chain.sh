#!/usr/bin/env bash
# chain.sh: after the WebKit attack run ends, one run at a time, each through the guard:
# build the trial, the trial's attack cells in Chromium, the lane's witness cells on the
# critic's cure build in Chromium, and the GPU trace on the cure build.
set -u
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/critic-r1
cd "$C" || exit 2
until grep -q '^rc=' readings/run-webkit-attack.txt; do sleep 10; done
G=~/.claude/guard/guarded
echo "== build trial $(date +%T)"
$G --timeout 30 -- ./build.sh trial trial 2>&1 | grep -v WARNING | tail -3
echo "== trial attack chromium $(date +%T)"
$G --timeout 15 -- node attack.mjs --dist ../trees/kdist-trial --engine chromium --label trial --cells pop-plain,pop-dim,pop-inline,pop-alert,pop-shift,pop-tw,hit,jump,fling 2>&1 | grep -v WARNING | cut -c1-160
echo "== lane witness on the critic's cure build, chromium $(date +%T)"
$G --timeout 20 -- node witness.mjs --dist ../trees/kdist-cure --engine chromium --label replica 2>&1 | grep -v WARNING | tail -3
echo "== gpu trace $(date +%T)"
$G --cpu-cores 0 --timeout 10 -- node witness.mjs --dist ../trees/kdist-cure --engine chromium --label replica --gpu 1 2>&1 | grep -v WARNING | tail -3
echo "== done $(date +%T)"
