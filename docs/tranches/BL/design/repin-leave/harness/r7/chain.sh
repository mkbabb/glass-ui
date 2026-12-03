#!/usr/bin/env bash
# chain.sh (repin-leave round 7): the Chromium reads on the landing form over 11.1.3
# (trees/r7-land, built from the final source), then the units, the critics' unit cells and
# the typecheck on the landing trees and the cure, then the whole unit suite on the landing
# tree. Each step is its own guarded run, through seat.sh, logs in harness/r7/logs.
set -u
cd "$(dirname "$0")" || exit 1
T=$(cd ../../trees && pwd)
free() { while [ -d .seat ]; do sleep 5; done; }
g() { free; ~/.claude/guard/guarded --timeout 40 -- ./seat.sh ./run.sh "$@" >> logs/ch-run.log 2>&1 || echo "$(date +%T) $3 exit $?" >> logs/ch-run.log; }
g $T/r7-land chromium land w7:wait k7:wait r2:lf r2:tap s6:sub s6:ctxsub r5:ariahid
SCROLL_N=3 g $T/r7-land chromium land-sn3 r5r:relay
g $T/r7-land chromium land r5:ctx r5:glide r5:vbox c3:sticky c3:sbox c3:scroll c3:move
g $T/r7-land chromium land c3:stale c3:tab c3:steal2 c3:sheetsteal r2:kbd r2:kbdpick r2:over r2:press r2:halo c5:dlghide
free; CELLS=1 ~/.claude/guard/guarded --timeout 30 -- ./seat.sh ./units.sh $T/r7-land $T/r7-r120 $T/r7-cure >> logs/units-run.log 2>&1
free; ~/.claude/guard/guarded --timeout 30 -- ./seat.sh bash -c "cd $T/r7-land && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile=$PWD/logs/full-r7-land.json > $PWD/logs/full-r7-land.log 2>&1; echo r7-land full exit \$?" >> logs/full-run.log 2>&1
echo "$(date +%T) chain done" >> logs/ch-run.log
