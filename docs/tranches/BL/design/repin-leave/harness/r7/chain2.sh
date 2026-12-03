#!/usr/bin/env bash
# chain2.sh (repin-leave round 7): round 6's landing form over 11.1.3 (trees/r7-r6), built
# with round 6's pages, and both waits read on it in Chromium, for the red column. Each step
# its own guarded run, through seat.sh.
set -u
cd "$(dirname "$0")" || exit 1
T=$(cd ../../trees && pwd)
free() { while [ -d .seat ]; do sleep 5; done; }
free; ~/.claude/guard/guarded --timeout 20 -- ./seat.sh ../r6/build.sh $T/r7-r6 > logs/build-r7-r6.log 2>&1 || echo "$(date +%T) build r7-r6 exit $?" >> logs/ch-run.log
free; ~/.claude/guard/guarded --timeout 20 -- ./seat.sh ./run.sh $T/r7-r6 chromium r6land w7:wait k7:wait >> logs/ch-run.log 2>&1 || echo "$(date +%T) r6land exit $?" >> logs/ch-run.log
echo "$(date +%T) chain2 done" >> logs/ch-run.log
