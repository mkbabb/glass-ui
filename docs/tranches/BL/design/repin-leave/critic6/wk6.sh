#!/usr/bin/env bash
# wk6.sh <part>: the round-6 critic's WebKit reads, each part one guarded --exclusive webkit
# run, taking the seat once it holds the lock. 30 s per cell. The Select at 1440 opened by a
# mouse times out in the probe in WebKit on every tree (rounds 1 to 6); those cells skip.
#   a  v11.1.1's cure: sub (menu and ContextMenu); 11.1.3 and 11.1.3 with the merged form:
#      round 2's tap at 390; the merged form: sub and ariahid
#   b  the merged form: round 2's lf, and the one-frame relay; 11.1.3: lf
#   guarded --exclusive webkit --timeout 45 -- ./wk6.sh a
set -e
cd "$(dirname "$0")"
T=$(cd ../trees && pwd)
export SKIP=relay-dock-select,relay-flow-select,steal2-select,scroll-select,sticky-select,sbox-select,move-select
echo "$(date +%T) wk $1 started" >> logs/wk.log
case "$1" in
  a) ./seat.sh ./run.sh $T/k6-cure webkit cure s6:sub || true
     ./seat.sh ./run.sh $T/k6-r113 webkit r113 r2:tap || true
     ./seat.sh ./run.sh $T/k6-r113c webkit r113c r2:tap s6:sub r5:ariahid || true ;;
  b) ./seat.sh ./run.sh $T/k6-r113c webkit r113c r2:lf || true
     ./seat.sh ./run.sh $T/k6-r113 webkit r113 r2:lf || true
     SCROLL_N=3 ./seat.sh ./run.sh $T/k6-r113c webkit r113c-sn3 r5r:relay || true ;;
esac
echo "$(date +%T) wk $1 done" >> logs/wk.log
