#!/usr/bin/env bash
# wk.sh: round 5's WebKit reads in one run (the lock is contended): the cure's latch, focus
# and hide cells and the cells they must keep, then the new cells on v11.1.1 and round 4.
# The Select at 1440 opened by a mouse times out in WebKit on every tree (rounds 1 to 4);
# those cells skip; the cells that open it from the keyboard read it. 30 s per cell.
#   guarded --exclusive webkit --timeout 75 -- ./wk.sh
set -uo pipefail
cd "$(dirname "$0")"
T=../../trees
date +%T > logs/wk-started
export SKIP=relay-dock-select,relay-flow-select,steal2-select,scroll-select,sticky-select,sbox-select,move-select
./seat.sh ./run.sh $T/r5-cure webkit cure r5:relay r5:ariahid r5:glide r5:ctx r5:dlgsel r5:vbox \
  c3:sticky c3:sbox c3:scroll c3:move c3:stale c3:tabopt c3:steal2 c3:sheetsteal c3:kbd r2:kbdpick
./seat.sh ./run.sh $T/r5-base webkit base r5:glide r5:ctx r5:dlgsel r5:vbox
./seat.sh ./run.sh $T/r5-r4 webkit r4 r5:glide r5:ctx r5:dlgsel r5:vbox
date +%T > logs/wk-done
