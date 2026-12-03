#!/usr/bin/env bash
# wk2.sh (repin-leave round 7): WebKit on the final build of the landing form (trees/r7-land,
# after the unmount guard was folded to one line): both waits and every surface's lf.
#   ~/.claude/guard/guarded --exclusive webkit --timeout 45 -- ./wk2.sh
set -e
cd "$(dirname "$0")"
T=$(cd ../../trees && pwd)
echo "$(date +%T) wk2 started" >> logs/wk.log
./seat.sh ./run.sh $T/r7-land webkit land2 w7:wait k7:wait r2:lf || true
echo "$(date +%T) wk2 done" >> logs/wk.log
