#!/usr/bin/env bash
# b3.sh <engine>: MEASURE-12 part H, the third batch (one guarded run; WebKit under `--exclusive webkit`): the H.3 cells
# and H.1 judges on the current build (dist-tip, wdist-tip) and v11.2.2 (wdist-v1122), and each H.2 plant's cells on its
# own build (m12/build12.sh), with the diag build's reversal cells read again with the returned faces logged (RU-275).
# Logs logs/m12-b3-*.<engine>.*; rows rows/m12-b3-*.<engine>/.
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; E="$1"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
cd "$H"
SC() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine "$E" --out "$2" --no-strip 2>&1 | cut -c1-140; }
S() { local dist="$1"; shift; bash m12/serve12.sh "$T" "$dist" 5592 -- "$@"; }
export -f SC P; export E W H T
echo "== $(date +%T) the current build's demo cells"
S dist-tip bash -c 'node m12/cells12.mjs 5592 b3-tip --engine $E --only ringd,hasym,toolbar,popnb,vpane; node m12/cells12.mjs 5592 b3-tip-ctl --engine $E --only toolbar --q "&ctl=1"; node m12/corner12.mjs 5592 5592 b3-tip --engine $E --only w-twoline,w-transport-coarse,w-speedtest,w-tallrow; for s in p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse p3-swap-layers-coarse p5-many-lift-fine; do P $s ../rows/m12-b3-tip.$E; done'
S dist-proto-shed_ru310-odd bash -c 'P p5-many-lift-fine ../rows/m12-b3-proto.$E'
echo "== $(date +%T) the plants' demo cells"
S dist-g8-nohold_ru255-noportal node m9/h1.mjs 5592 m12-plant-ru255-both --engine $E --only menu
S dist-ru255-noportal node m9/h1.mjs 5592 m12-plant-ru255-noportal --engine $E --only menu
S dist-tip node m9/h1.mjs 5592 m12-plant-tip-ru255 --engine $E --only menu
for pl in ru273-squaremark ru273-squarefill; do S dist-$pl bash -c "for s in p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse; do P \$s ../rows/m12-b3-$pl.\$E; done"; done
S dist-ru314-late bash -c 'P p3-swap-xf-coarse ../rows/m12-b3-ru314-late.$E; P p3-swap-xf-fine ../rows/m12-b3-ru314-late.$E'
S dist-ru275-late bash -c 'for s in p3-rev-fold-50-ptr p3-rev-unfold-50-out p3-rev-fold-25-press; do P $s ../rows/m12-b3-ru275-late.$E; done'
S dist-ru257-margin node m12/cells12.mjs 5592 b3-ru257-margin --engine $E --only popnb
S dist-ru291-lf14 node m12/cells12.mjs 5592 b3-ru291-lf14 --engine $E --only hasym
S dist-ru209-nohold node m12/cells12.mjs 5592 b3-ru209-nohold --engine $E --only vpane
S dist-ru293-g4all bash -c 'P p3-seat-long-coarse ../rows/m12-b3-ru293-g4all.$E'
S dist-tip bash -c 'P p3-seat-long-coarse ../rows/m12-b3-tip-g4.$E'
S dist-ru293-ru140all bash -c 'node m9m/atlashead.mjs 5592 m12-plant-ru293-ru140all --engine $E; node m9/face9.mjs 5592 m12-plant-ru293-ru140all --engine $E'
S dist-diag-carrier_diag-fit bash -c 'for s in p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-fold-75-ptr p3-rev-fold-25-press p3-rev-fold-50-press p3-rev-fold-75-press p3-rev-unfold-25-out p3-rev-unfold-50-out p3-rev-unfold-75-out p3-rev-unfold-25-esc p3-rev-unfold-50-esc p3-rev-unfold-75-esc; do P $s ../rows/m12-b3-rev.$E; done'
echo "== $(date +%T) the invitation-form page's cells"
node m12/cellsw12.mjs "$E" "tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122" "$L/m12-b3-cellsw.$E.json"
CORNER_FORMS=pill,rounded,card node m11/inv11.mjs "$E" "tip=$T/wdist-tip" "$L/m12-b3-corner.$E.json" --only corner
node m12/press12.mjs "$E" "diag=$T/wdist-diag-carrier_diag-fit" "$L/m12-b3-press.$E.json"
node m12/second12.mjs "$E" "tip=$T/wdist-tip,second=$T/wdist-ru297-second" "$L/m12-b3-second.$E.json"
echo "== $(date +%T) the harness pages (o268 on the idle fold, RU-316)"
bash m12/spec12.sh tip 5601 "$E" idle-fold release-11-0-2.config.ts release-11-0-2.spec.ts "an idle fold lays out once per morph frame"
bash m12/spec12.sh o268 5601 "$E" idle-fold release-11-0-2.config.ts release-11-0-2.spec.ts "an idle fold lays out once per morph frame"
echo "== $(date +%T) done"
