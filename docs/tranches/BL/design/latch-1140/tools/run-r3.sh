#!/usr/bin/env bash
# run-r3.sh <engine>: round 3's witness runs in one engine, one after another, one browser
# each: the new and changed cells on the round-2 cure (dist-r2, the red side), every cell
# on the round-3 cure (dist-r3) and on the gate (dist-gate4: the stack, shape-1140's patch
# and round 3). Run under the guard; WebKit under --exclusive webkit.
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140/tools
cd "$H" || exit 2
E="$1"
NEW=focus,focus-hold,deep,focus-top,focus-below,share-later,share-first,throw,child,curve,snap,pop-dim,pop-inline,pop-alert
echo "== $(date +%T) r2 new cells ($E)"
node witness.mjs --dist ../trees/dist-r2 --engine "$E" --label r2-new --cells "$NEW"
echo "== $(date +%T) r3 every cell ($E)"
node witness.mjs --dist ../trees/dist-r3 --engine "$E" --label r3
echo "== $(date +%T) gate4 every cell ($E)"
node witness.mjs --dist ../trees/dist-gate4 --engine "$E" --label gate4
echo "== $(date +%T) done"
