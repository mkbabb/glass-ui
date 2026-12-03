#!/usr/bin/env bash
# chain7.sh: the round-6 critic's Chromium reads after the reboot, one guarded run per step,
# each asking for a slot only once this seat is free (the WebKit run takes the seat too).
#   1  the cure: the relay with the scroll in the re-lay's frame (SCROLL_N=2), then a frame later
#   2  11.1.3 with the merged form: round 2's tap at 390, sub, ariahid, round 2's lf; the
#      one-frame relay
#   3  11.1.3: round 2's lf (the landing base)
#   4  11.1.3 with the merged form: ctx, glide, vbox, sticky, sbox, scroll, move; stale, tab,
#      steal2, sheetsteal, kbd, kbdpick, over, press, halo, dlghide
#   5  the whole unit suite on 11.1.3 and on the merged form; vue-tsc on both landing trees
set -u
cd "$(dirname "$0")" || exit 1
T=$(cd ../trees && pwd)
free() { while [ -d .seat ]; do sleep 5; done; }
g() { free; ~/.claude/guard/guarded --timeout 40 -- ./seat.sh ./run.sh "$@" >> logs/ch7-run.log 2>&1 || echo "$(date +%T) $3 exit $?" >> logs/ch7-run.log; }
SCROLL_N=2 g $T/k6-cure chromium cure-sn2 r5r:relay
SCROLL_N=3 g $T/k6-cure chromium cure-sn3 r5r:relay
g $T/k6-r113c chromium r113c r2:tap s6:sub r5:ariahid r2:lf
SCROLL_N=3 g $T/k6-r113c chromium r113c-sn3 r5r:relay
g $T/k6-r113 chromium r113 r2:lf
g $T/k6-r113c chromium r113c r5:ctx r5:glide r5:vbox c3:sticky c3:sbox c3:scroll c3:move
g $T/k6-r113c chromium r113c c3:stale c3:tab c3:steal2 c3:sheetsteal r2:kbd r2:kbdpick r2:over r2:press r2:halo c5:dlghide
free; ~/.claude/guard/guarded --timeout 30 -- ./seat.sh ./full6.sh $T/k6-r113 $T/k6-r113c >> logs/full-run.log 2>&1
for t in k6-r113c k6-r120c; do (cd $T/$t && ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json) > logs/tsc7-$t.log 2>&1; echo "exit $?" >> logs/tsc7-$t.log; done
echo "$(date +%T) chain7 done" >> logs/ch7-run.log
