#!/usr/bin/env bash
# wk7.sh: the round-6 critic's WebKit reads after the reboot, one guarded --exclusive webkit
# run, each spec taking the seat once the run holds the lock. 30 s per cell. The Select at
# 1440 opened by a mouse times out in the probe in WebKit on every tree; those cells skip.
#   11.1.3 with the merged form: round 2's lf (all 100 cells again: the 18:36 stop cut the
#   first read at 71); the one-frame relay (SCROLL_N=3); the cure: the same-frame relay
#   (SCROLL_N=2).
#   guarded --exclusive webkit --timeout 45 -- ./wk7.sh
set -e
cd "$(dirname "$0")"
T=$(cd ../trees && pwd)
export SKIP=relay-dock-select,relay-flow-select
echo "$(date +%T) wk7 started" >> logs/wk.log
./seat.sh ./run.sh $T/k6-r113c webkit r113c r2:lf || true
SCROLL_N=3 ./seat.sh ./run.sh $T/k6-r113c webkit r113c-sn3 r5r:relay || true
SCROLL_N=2 ./seat.sh ./run.sh $T/k6-cure webkit cure-sn2 r5r:relay || true
echo "$(date +%T) wk7 done" >> logs/wk.log
