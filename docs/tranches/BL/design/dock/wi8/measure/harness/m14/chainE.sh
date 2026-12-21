#!/usr/bin/env bash
# chainE.sh: MEASURE-14 part H.3 and H.4: the pinned arm on keyframes's form (RU-407: m14/wbuild14.sh builds the page on the
# tip, then with ru407-arm; m14/pin14.mjs reads each, both engines); the edge's clock and the trigger's legs (RU-394:
# m14/edgeclock14.mjs, both engines); G-11's folds at 4x on the GPU lane (RU-391: m14/cost14.mjs, twenty reps of w-seat,
# w-pill and w-ctl, each its own run; m14/g11stacks14.mjs). VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
for v in tip:"" arm:ru407-arm; do
  lab=${v%%:*}; pl=${v#*:}
  bash m14/wbuild14.sh pin-$lab $pl > $L/pin-build-$lab.txt 2>&1 || { echo "NOT READ: the build of pin-$lab failed" > $L/pin-$lab.txt; continue; }
  grep -q "BUILT pin-$lab" $T/wdist-plant13/plant14.txt || { echo "NOT READ: stamp" > $L/pin-$lab.txt; continue; }
  for E in chromium webkit; do r pin-$lab $E $T - 0 -- node m14/pin14.mjs $E $T/wdist-plant13 $lab $L/pin-$lab.$E.json >> $L/pin-$lab.txt 2>&1; done
done
for E in chromium webkit; do r edgeclock $E $T dist-s13 5646 -- node m14/edgeclock14.mjs 5646 $L/edgeclock.$E.json --engine $E > $L/edgeclock.$E.txt 2>&1; done
for c in w-seat w-pill w-ctl; do r g11f-$c gpu $T dist-s13 5646 -- node m14/cost14.mjs 5646 m14-g11f-$c --cells $c --reps 20 > $L/g11f-$c.txt 2>&1; ~/.claude/guard/guarded --light --timeout 10 -- node m14/g11stacks14.mjs m14-g11f-$c $T/dist-s13 4x all > $L/g11stacks-$c-4x.txt 2>&1; done
echo done > $L/chainE.done
