#!/usr/bin/env bash
# b5.sh <engine>: MEASURE-12 part H, the follow-up batch after b3's readings (one guarded run): hasym on ink with the pointer
# off the dock before the two shots, the toolbar's positive control writing a box-affecting style, corner12's two-line cell
# with a face two lines tall, and the curve on what paints on the coarse cells with the paint tracks broadened (the
# face's own controls, the run's mark, every glyph), on the current build and on the two RU-273 plants.
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; E="$1"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
cd "$H"
SC() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine "$E" --out "$2" --no-strip 2>&1 | cut -c1-140; }
S() { local dist="$1"; shift; bash m12/serve12.sh "$T" "$dist" 5592 -- "$@"; }
export -f SC P; export E W H T
S dist-tip bash -c 'node m12/cells12.mjs 5592 b5-tip --engine $E --only hasym; [ $E = chromium ] && node m12/cells12.mjs 5592 b5-tip-ctl --engine $E --only toolbar --q "&ctl=1"; node m12/corner12.mjs 5592 5592 b5-tip --engine $E --only w-twoline; for s in p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse p3-swap-layers-coarse p3-fold-seat-coarse; do P $s ../rows/m12-b5-tip.$E; done'
S dist-ru291-lf14 node m12/cells12.mjs 5592 b5-ru291-lf14 --engine $E --only hasym
for pl in ru273-squaremark ru273-squarefill; do S dist-$pl bash -c "for s in p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse p3-fold-seat-coarse; do P \$s ../rows/m12-b5-$pl.\$E; done"; done
# RU-310: the fine-pointer cells whose room holds an even count on the current build (the site's six pages at 430 and 440,
# a fine pointer), on the current build, form (i) with the odd count on every pointer, and v11.2.2
node m12/ends12.mjs "$E" "tip=$T/wdist-tip,proto=$T/wdist-proto-shed_ru310-odd,v1122=$W/.m11-1122/wdist-v1122" "$L/m12-ends-even.$E.json" "form=site,scheme=light,dpr=1,width=430|form=site,scheme=light,dpr=1,width=440" > "$L/m12-ends-even.$E.txt" 2>&1
