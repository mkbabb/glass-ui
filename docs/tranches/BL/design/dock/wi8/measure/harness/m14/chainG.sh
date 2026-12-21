#!/usr/bin/env bash
# chainG.sh: MEASURE-14 part H.3 (RU-400): w-ha's clause under --dock-scale 1.25, with the current seat pressed, and with
# the dock's parent blooming in as the mark lands (m14/hasym14.mjs), both engines. VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
# RU-384 again (chain B's first held-layout runs waited on a selector the dock-wi8 page does not have): the d14 diag build
# into dist-plant13 once more, then B's held layout in Chromium, WebKit 2287 and 2311.
PLANTPY=$H/m14/plant14.py bash m14/build14m.sh demo d14-carrier+diag13-face+d14-faces plant13 > $L/bheld-build.txt 2>&1
if grep -q "BUILT d14-carrier+diag13-face+d14-faces" $T/dist-plant13/plant14.txt; then
  r bheld chromium $T dist-plant13 5647 -- node m14/bheld14.mjs 5647 $L/bheld.chromium.json > $L/bheld.chromium.txt 2>&1
  r bheld webkit $T dist-plant13 5647 -- node m14/bheld14.mjs 5647 $L/bheld.webkit.json --engine webkit > $L/bheld.webkit.txt 2>&1
  r bheld-2311 wk2311 $T dist-plant13 5647 -- node m14/bheld14.mjs 5647 $L/bheld.webkit-2311.json --engine webkit --wk 2311 > $L/bheld.webkit-2311.txt 2>&1
fi
for E in chromium webkit; do for v in scale press bloom; do r hasym-$v $E $T dist-s13 5647 -- node m14/hasym14.mjs 5647 m14 --engine $E --variant $v > $L/hasym-$v.$E.txt 2>&1; done; done
echo done > $L/chainG.done
# RU-407: RU-348's re-aim leg (m14/reaim14.mjs on wdist-s13), both engines.
for E in chromium webkit; do r reaim $E $T - 0 -- node m14/reaim14.mjs $E $T/wdist-s13 $L/reaim.$E.json > $L/reaim.$E.txt 2>&1; done
echo done > $L/chainG2.done
# RU-406: the pill host on a one-line and a two-line face, on the tip's page and with ru324-nomin2 (min() out of both lines).
for E in chromium webkit; do r pillhost $E $T - 0 -- node m14/pillhost14.mjs $E tip=$T/wdist-s13 $L/pillhost.tip.$E.json > $L/pillhost.tip.$E.txt 2>&1; done
PLANTPY=$H/m14/plant14.py bash m14/build14m.sh wpage ru324-nomin2 plant13 > $L/pillhost-build.txt 2>&1 && grep -q "BUILT ru324-nomin2" $T/wdist-plant13/plant14.txt && for E in chromium webkit; do r pillhost-plant $E $T - 0 -- node m14/pillhost14.mjs $E ru324-nomin2=$T/wdist-plant13 $L/pillhost.plant.$E.json > $L/pillhost.plant.$E.txt 2>&1; done
echo done > $L/chainG3.done
# RU-422: the resize witness's at-rest leg on the tip, then with readStale's read out (dist-plant13), both engines, judged by
# m14/cont14.py.
for E in chromium webkit; do r resize $E $T dist-s13 5647 -- node m14/resize14.mjs 5647 tip $L/resize.tip.$E.json --engine $E > $L/resize.tip.$E.txt 2>&1; done
PLANTPY=$H/m14/plant14.py bash m14/build14m.sh demo ru422-nostale plant13 > $L/resize-build.txt 2>&1 && grep -q "BUILT ru422-nostale" $T/dist-plant13/plant14.txt && for E in chromium webkit; do r resize-plant $E $T dist-plant13 5647 -- node m14/resize14.mjs 5647 ru422-nostale $L/resize.plant.$E.json --engine $E > $L/resize.plant.$E.txt 2>&1; done
python3 -I m14/cont14.py $L/resize.tip.*.json $L/resize.plant.*.json > $L/resize-cont.txt 2>&1
echo done > $L/chainG4.done
