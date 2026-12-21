#!/usr/bin/env bash
# chainH.sh: MEASURE-14 part H.2 (RU-404 as amended M13-7): the three swap cells (scenarios-m12 p3-swap-xf-fine, -coarse,
# -dark), five takes, both engines, by m14/probe14.mjs on the thirteenth's diag build (dist-s13, VITE_DOCK_HOLD=1) and on
# the plant ru339-xlate1 (the exchange sync a frame late, built into dist-plant13 by m14/build14m.sh), judged by
# m14/turn14.py. VOID runs are taken again.
H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$H"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.s13-tree; L=../logs/m14
r() { for k in 1 2 3; do bash m14/run14.sh "$@"; rc=$?; [ $rc = 86 ] || return $rc; done; }
SW="p3-swap-xf-fine p3-swap-xf-coarse p3-swap-xf-dark"
for E in chromium webkit; do r turn-tip $E $T dist-s13 5648 -- sh -c 'for k in 1 2 3 4 5; do for s in '"$SW"'; do node m14/probe14.mjs '"$W"' dock-wi8 scenarios-m12/$s.json --port 5648 --engine '"$E"' --out ../rows/m14-turn-tip.'"$E"'/take$k --no-strip 2>&1 | cut -c1-120; done; done' > $L/turn-tip.$E.txt 2>&1; done
PLANTPY=$H/m14/plant14.py bash m14/build14m.sh demo ru339-xlate1 plant13 > $L/turn-build.txt 2>&1 && grep -q "BUILT ru339-xlate1" $T/dist-plant13/plant14.txt && for E in chromium webkit; do r turn-plant $E $T dist-plant13 5648 -- sh -c 'for k in 1 2 3 4 5; do for s in '"$SW"'; do node m14/probe14.mjs '"$W"' dock-wi8 scenarios-m12/$s.json --port 5648 --engine '"$E"' --out ../rows/m14-turn-xlate1.'"$E"'/take$k --no-strip 2>&1 | cut -c1-120; done; done' > $L/turn-plant.$E.txt 2>&1; done
python3 -I m14/turn14.py ../rows/m14-turn-tip.*/take*/*.json* > $L/turn14-tip.txt 2>&1
python3 -I m14/turn14.py ../rows/m14-turn-xlate1.*/take*/*.json* > $L/turn14-xlate1.txt 2>&1
echo done > $L/chainH.done
# RU-419: G-15's dark leg at RU-382's 5 %: the current edge against the dock and a hovered neighbour (m14/edge14.mjs at the
# build's own shares, 72 and 76 %), on the tip and with s13-edge (the edge off), Chromium deciding, WebKit printed.
for E in chromium webkit; do r edge5 $E $T dist-s13 5648 -- node m14/edge14.mjs 5648 $L/edge5.tip.$E.json --engine $E --light 72 --dark 76 --cstep 5 > $L/edge5.tip.$E.txt 2>&1; done
PLANTPY=$H/m14/plant14.py bash m14/build14m.sh demo s13-edge plant13 > $L/edge5-build.txt 2>&1 && grep -q "BUILT s13-edge" $T/dist-plant13/plant14.txt && for E in chromium webkit; do r edge5-plant $E $T dist-plant13 5648 -- node m14/edge14.mjs 5648 $L/edge5.plant.$E.json --engine $E --light 72 --dark 76 --cstep 5 > $L/edge5.plant.$E.txt 2>&1; done
# RU-385: the cause of gregg's branch-out step under B: the carrier's held layout on gregg's figure dock (m14/gpage built
# over the tip with d14-carrier), Reduce Motion, branch out, 1440 and 390, both engines.
python3 -I m14/plant14.py $T d14-carrier apply > $L/gregg-diag-build.txt 2>&1 && bash m14/gbuild14.sh $T gdist14 >> $L/gregg-diag-build.txt 2>&1; python3 -I m14/plant14.py $T d14-carrier revert >> $L/gregg-diag-build.txt 2>&1; CLEAN_REF=da809e2d1 python3 -I pm/clean.py $T >> $L/gregg-diag-build.txt 2>&1
for E in chromium webkit; do r bheld-gregg $E $T gdist14 5648 -- node m14/bheld14.mjs 5648 $L/bheld-gregg.$E.json --engine $E --cell gregg > $L/bheld-gregg.$E.txt 2>&1; done
echo done > $L/chainH2.done
# RU-393 (R13-10): the page toggle at today's face and at the nearest step of its own ramp, composed for the record.
r tshot chromium $T tdist14 5648 -- node m14/tshot14.mjs 5648 $L/tshot > $L/tshot.txt 2>&1
/opt/homebrew/bin/python3.14 m14/tstrip14.py $L/tshot /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/fold/strip-toggle-step-14h.chromium.png >> $L/tshot.txt 2>&1
echo done > $L/chainH3.done
# RU-394 again (chain E's edge clock read no seat on the trigger's page and no change on the tab): the seat taken in the
# open run and visible, the trigger's page by its cell id.
for E in chromium webkit; do r edgeclock2 $E $T dist-s13 5648 -- node m14/edgeclock14.mjs 5648 $L/edgeclock2.$E.json --engine $E > $L/edgeclock2.$E.txt 2>&1; done
echo done > $L/chainH4.done
# RU-390 again: chain F's G-10 rows cut each box-shadow at 200 characters, at different places in the two engines' own
# number formats, so the comparator read a cut string as a difference; the rows again with every value whole.
for E in chromium webkit; do r g10t2 $E $T - 0 -- node m14/g10t14.mjs $E $T/wdist-s13 $L/g10t2.$E.json > $L/g10t2.$E.txt 2>&1; done
python3 -I m14/g10cmp14.py $L/g10t2.chromium.json $L/g10t2.webkit.json > $L/g10cmp2.txt 2>&1
echo done > $L/chainH5.done
