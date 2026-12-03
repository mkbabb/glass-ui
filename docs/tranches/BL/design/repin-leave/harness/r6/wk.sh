#!/usr/bin/env bash
# wk.sh <part>: round 6's WebKit reads, each part one guarded --exclusive webkit run (the
# lock is contended; keep each short), taking the seat once it holds the lock. The Select
# at 1440 opened by a mouse times out in WebKit on every tree (rounds 1 to 5); those cells
# skip, and the cells that open it from the keyboard read it. 30 s per cell.
#   a  sub on both trees; the one-frame relay on both trees
#   b  the cure: ariahid, ctx, relay, stale, tabopt, kbd, kbdpick; v11.1.1's one-frame relay again
#   guarded --exclusive webkit --timeout 45 -- ./wk.sh a
set -e
cd "$(dirname "$0")"
T=../../trees
export SKIP=relay-dock-select,relay-flow-select,steal2-select,scroll-select,sticky-select,sbox-select,move-select
echo "$(date +%T) wk $1 started" >> logs/wk.log
case "$1" in
  a) ./seat.sh ./run.sh $T/r6-cure webkit cure s6:sub || true
     ./seat.sh ./run.sh $T/r6-base webkit v1111 s6:sub || true
     SCROLL_N=3 ./seat.sh ./run.sh $T/r6-cure webkit cure-sn3 r5r:relay || true
     SCROLL_N=3 ./seat.sh ./run.sh $T/r6-base webkit v1111-sn3 r5r:relay || true ;;
  b) ./seat.sh ./run.sh $T/r6-cure webkit cure r5:ariahid r5:ctx r5:relay c3:stale c3:tabopt c3:kbd r2:kbdpick || true
     # v11.1.1's one-frame relay timed out at boot on every cell in part a; four cells again.
     SCROLL_N=3 ONLY=relay-dock-menu,relay-flow-pop SCHEMES=light ./seat.sh ./run.sh $T/r6-base webkit v1111-sn3-retry r5r:relay || true ;;
esac
echo "$(date +%T) wk $1 done" >> logs/wk.log
