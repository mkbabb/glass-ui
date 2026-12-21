#!/usr/bin/env bash
# chainI.sh: MEASURE-14 part H.3, two cells read again: RU-422's resize leg on a dock that folds (w-std; dock-comp's nav
# dock never folds, so chain G's read had no travel), tip and ru422-nostale, both engines; RU-348's re-aim leg with the
# capsule seat's centre read in the frame before the move (chain G's read took it as the open began, and the seats had
# moved), both engines. VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
for E in chromium webkit; do r resize2 $E $T dist-s13 5649 -- node m14/resize14.mjs 5649 tip $L/resize2.tip.$E.json --engine $E > $L/resize2.tip.$E.txt 2>&1; done
PLANTPY=$H/m14/plant14.py bash m14/build14m.sh demo ru422-nostale plant13 > $L/resize2-build.txt 2>&1 && grep -q "BUILT ru422-nostale" $T/dist-plant13/plant14.txt && for E in chromium webkit; do r resize2-plant $E $T dist-plant13 5649 -- node m14/resize14.mjs 5649 ru422-nostale $L/resize2.plant.$E.json --engine $E > $L/resize2.plant.$E.txt 2>&1; done
python3 -I m14/cont14.py $L/resize2.tip.*.json $L/resize2.plant.*.json > $L/resize2-cont.txt 2>&1
for E in chromium webkit; do r reaim2 $E $T - 0 -- node m14/reaim14.mjs $E $T/wdist-s13 $L/reaim2.$E.json > $L/reaim2.$E.txt 2>&1; done
echo done > $L/chainI.done
