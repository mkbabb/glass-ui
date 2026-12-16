#!/usr/bin/env bash
# run-r2.sh <engine>: round 2's witness runs in one engine, one after another, one browser
# each: the new cells on the round-1 cure (dist-r1, the red side), every cell on the
# round-2 cure (dist-r2) and on the gate (dist-gate2, the stack with shape-1140's patch
# and round 2). Run under the guard; WebKit under --exclusive webkit.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/tools
cd "$H" || exit 2
E="$1"
NEW=pop-plain,pop-dim,pop-inline,pop-alert,pop-shift,hit,tempo,tempo-fade
echo "== $(date +%T) r1 new cells ($E)"
node witness.mjs --dist ../trees/dist-r1 --engine "$E" --label r1-new --cells "$NEW"
echo "== $(date +%T) r2 every cell ($E)"
node witness.mjs --dist ../trees/dist-r2 --engine "$E" --label r2
echo "== $(date +%T) gate2 every cell ($E)"
node witness.mjs --dist ../trees/dist-gate2 --engine "$E" --label gate2
echo "== $(date +%T) done"
