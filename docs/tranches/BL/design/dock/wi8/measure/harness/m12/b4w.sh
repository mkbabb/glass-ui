#!/usr/bin/env bash
# b4w.sh: MEASURE-12 part H, every WebKit leg of this part in ONE `guarded --exclusive webkit` run (WebKit 2287), one
# browser per step: the shedding form's cells and specs (h4shed), `:1386`'s corners (RU-284), `:591` on v11.3.0's build
# (RU-296), the swap, reversal and retarget rows on the diag build (h4diag), the press takes (RU-287, RU-288), the H.3
# cells on the current build and v11.2.2, and each H.2 plant's WebKit leg on its own build.
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; E=webkit; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T=$W/.m10-tip
cd "$H"
SC() { for d in scenarios-m12 scenarios-m11 scenarios-m10 scenarios-m9 scenarios-m6 scenarios-m5 scenarios-m3; do [ -f "$H/$d/$1.json" ] && { echo "$d/$1.json"; return; }; done; }
P() { node m12/probe12.mjs "$W" dock-wi8 "$(SC "$1")" --port 5592 --engine webkit --out "$2" --no-strip 2>&1 | cut -c1-140; }
S() { local dist="$1"; shift; bash m12/serve12.sh "$T" "$dist" 5592 -- "$@"; }
export -f SC P; export W H T
echo "== $(date +%T) h4shed"; bash m12/h4shed.sh webkit
echo "== $(date +%T) :1386's corners (RU-284)"
cp m12/vite.hpages.config.ts "$T/m12-hpages.config.ts"
(cd "$T" && HP_OUT=hdist-tip exec node node_modules/vite/bin/vite.js preview --config m12-hpages.config.ts --host 127.0.0.1 --port 5601 --strictPort) > /dev/null 2>&1 & SP=$!
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 http://127.0.0.1:5601/ && break; sleep 0.5; done
node m12/corners12.mjs 5601 "$L/m12-h4-corners.webkit.json" --engine webkit > "$L/m12-h4-corners.webkit.txt" 2>&1; kill $SP 2>/dev/null
echo "== $(date +%T) :591 on v11.3.0's build (RU-296)"
TREE=$W/.m12-1130 PROJECTS=webkit bash m12/spec12.sh v1130 5602 webkit o101-591 webkit-2287.config.ts release-10-1-2.spec.ts "O-101" > "$L/m12-h4-591.webkit.txt" 2>&1
PROJECTS=webkit bash m12/spec12.sh tip 5602 webkit o101-591 webkit-2287.config.ts release-10-1-2.spec.ts "O-101" >> "$L/m12-h4-591.webkit.txt" 2>&1
echo "== $(date +%T) the diag build's rows"
S dist-diag-carrier_diag-fit bash -c 'for k in 1 2 3 4 5; do for s in p3-swap-xf-fine p3-swap-xf-coarse p3-swap-xf-dark; do P $s ../rows/m12-h4-swap.webkit/take$k; done; done; for s in p3-rev-fold-25-ptr p3-rev-fold-50-ptr p3-rev-fold-75-ptr p3-rev-fold-25-press p3-rev-fold-50-press p3-rev-fold-75-press p3-rev-unfold-25-out p3-rev-unfold-50-out p3-rev-unfold-75-out p3-rev-unfold-25-esc p3-rev-unfold-50-esc p3-rev-unfold-75-esc; do P $s ../rows/m12-b3-rev.webkit; done; for k in 1 2; do P p3-seat-long-coarse ../rows/m12-h4-aim.webkit/take$k; done'
echo "== $(date +%T) the press takes"
node m12/press12.mjs webkit "diag=$T/wdist-diag-carrier_diag-fit" "$L/m12-b3-press.webkit.json" --only glide > "$L/m12-b3-press.webkit.txt" 2>&1
node m12/press12.mjs webkit "diag=$T/wdist-diag-carrier_diag-fit" "$L/m12-b3-pressmenu.webkit.json" --only menu,menumid --takes 4 >> "$L/m12-b3-press.webkit.txt" 2>&1
echo "== $(date +%T) the H.3 cells"
node m12/cellsw12.mjs webkit "tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122" "$L/m12-b3-cellsw.webkit.json" > "$L/m12-b3-cellsw.webkit.txt" 2>&1
CORNER_FORMS=pill,rounded,card node m11/inv11.mjs webkit "tip=$T/wdist-tip" "$L/m12-b3-corner.webkit.json" --only corner > "$L/m12-b3-corner.webkit.txt" 2>&1
node m12/second12.mjs webkit "tip=$T/wdist-tip,second=$T/wdist-ru297-second" "$L/m12-b3-second.webkit.json" > "$L/m12-b3-second.webkit.txt" 2>&1
S dist-tip bash -c 'node m12/cells12.mjs 5592 b4-tip --engine webkit --only ringd,hasym,toolbar,popnb,vpane; for s in p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse p3-swap-layers-coarse p3-fold-seat-coarse p5-many-lift-fine; do P $s ../rows/m12-b3-tip.webkit; done' > "$L/m12-b4-tipcells.webkit.txt" 2>&1
S dist-proto-shed_ru310-odd bash -c 'P p5-many-lift-fine ../rows/m12-b3-proto.webkit' >> "$L/m12-b4-tipcells.webkit.txt" 2>&1
echo "== $(date +%T) the plants' WebKit legs"
{
S dist-g8-nohold_ru255-noportal node m9/h1.mjs 5592 m12-plant-ru255-both --engine webkit --only menu
S dist-ru255-noportal node m9/h1.mjs 5592 m12-plant-ru255-noportal --engine webkit --only menu
for pl in ru273-squaremark ru273-squarefill; do S dist-$pl bash -c "for s in p3-fold-flow-coarse p3-fold-layers-coarse p3-swap-color-coarse p3-fold-seat-coarse; do P \$s ../rows/m12-b3-$pl.webkit; done"; done
S dist-ru275-late bash -c 'for s in p3-rev-fold-50-ptr p3-rev-unfold-50-out p3-rev-fold-25-press; do P $s ../rows/m12-b3-ru275-late.webkit; done'
S dist-ru257-margin node m12/cells12.mjs 5592 b4-ru257-margin --engine webkit --only popnb
S dist-ru209-nohold node m12/cells12.mjs 5592 b4-ru209-nohold --engine webkit --only vpane
S dist-ru291-lf14 node m12/cells12.mjs 5592 b4-ru291-lf14 --engine webkit --only hasym
} > "$L/m12-b4-plants.webkit.txt" 2>&1
echo "== $(date +%T) Chromium re-reads inside this run (the disk gate held new runs from 18:40): hasym on ink with the fades settled, the second writer by write count"
{
E=chromium
S dist-tip node m12/cells12.mjs 5592 b4c-tip --engine chromium --only hasym
S dist-ru291-lf14 node m12/cells12.mjs 5592 b4c-ru291-lf14 --engine chromium --only hasym
node m12/second12.mjs chromium "tip=$T/wdist-tip,second=$T/wdist-ru297-second" "$L/m12-b4c-second.chromium.json"
node m12/owner12w.mjs chromium "$T/wdist-tip" /private/tmp/claude-504/s/988127592248/scratchpad/owner12w-try2 --only q24t
S dist-tip node m12/owner12.mjs 5592 /private/tmp/claude-504/s/988127592248/scratchpad/owner12-try --only q23zpair,q29,q19,q25
} > "$L/m12-b4c.chromium.txt" 2>&1
node m12/owner12w.mjs webkit "$T/wdist-tip" /private/tmp/claude-504/s/988127592248/scratchpad/owner12w-try-webkit > "$L/m12-h5-owner12w-try.webkit.txt" 2>&1
echo "== $(date +%T) done"
