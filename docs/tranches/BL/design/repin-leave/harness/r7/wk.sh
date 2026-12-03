#!/usr/bin/env bash
# wk.sh (repin-leave round 7): the WebKit reads on the landing form over 11.1.3 (trees/r7-land),
# one guarded --exclusive webkit run, each spec taking this seat once the run holds the lock.
# 30 s per cell. The Select at 1440 opened by a mouse times out in the probe in WebKit on every
# tree, rounds 1 to 6; its relay cells skip.
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- ./wk.sh
set -e
cd "$(dirname "$0")"
T=$(cd ../../trees && pwd)
echo "$(date +%T) wk started" >> logs/wk.log
./seat.sh ./run.sh $T/r7-land webkit land w7:wait k7:wait || true
SKIP=relay-dock-select,relay-flow-select SCROLL_N=3 ./seat.sh ./run.sh $T/r7-land webkit land-sn3 r5r:relay || true
./seat.sh ./run.sh $T/r7-land webkit land r2:lf r2:tap || true
echo "$(date +%T) wk done" >> logs/wk.log
