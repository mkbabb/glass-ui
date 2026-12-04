#!/usr/bin/env bash
# Critic r3 stacks: every order LANDING.md names, with `git apply --cached` on a scratch
# index seeded from each critic tree's `base` (88bb811f3 and 7d760cd54, docs/ left out).
# No working tree is written except where `-3` drops another lane's new file, which is
# reported and removed (git -C <tree> clean, after the tree is checked).
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design/slider-1112; DS=$GU/docs/tranches/BL/design
P=$D/patches; PP=$DS/ports-1112/patches
S=/private/tmp/claude-504/s/988127592248/scratchpad
T20=$D/trees/crit3-20 T12=$D/trees/crit3-12
for t in $T20 $T12; do [ -d $t/.git ] && [ "$(git -C $t rev-parse --show-toplevel)" = "$t" ]; done
six="149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press M-15-touch-target"
order12="44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer"
ap() { local T=$1 f=$2; if git -C $T apply --cached "$f" 2>/dev/null; then echo -n "ok "; elif git -C $T apply --cached -3 "$f" >/dev/null 2>&1; then echo -n "-3($(basename $f .patch)) "; else echo -n "FAIL($(basename $f .patch)) "; fi; }
run() { local T=$1; shift; export GIT_INDEX_FILE=$S/idx-c3; rm -f $GIT_INDEX_FILE; git -C $T read-tree base; for f in "$@"; do ap $T "$f"; done; echo; unset GIT_INDEX_FILE; }
mine20=(); for m in $six; do mine20+=("$P/$m.1120.patch"); done
mine12=(); for m in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press; do mine12+=("$P/$m.1112.patch"); done
ports12=(); for p in $order12; do ports12+=("$PP/$p.patch"); done
op12=("$P/149-touch-intent.1112.patch" "$P/152-cross-axis-floor-and-chip.1112-over-ports.patch" "$P/148-thumb-first-frame.1112.patch" "$P/150-held-fill-shape.1112-over-ports.patch" "$P/219-no-carriers-disabled-press.1112.patch")
echo "11.2.0 six in order:"; run $T20 "${mine20[@]}"
echo "11.1.x five in order:"; run $T12 "${mine12[@]}"
echo "11.1.x ports' twelve, then the five over ports:"; run $T12 "${ports12[@]}" "${op12[@]}"
echo "11.1.x ports' twelve, 146, then the five over ports:"; run $T12 "${ports12[@]}" "$PP/146-range-end-and-command-field-rings.patch" "${op12[@]}"
echo "11.1.x the bare five, then ports' twelve (the slider lane first):"; run $T12 "${mine12[@]}" "${ports12[@]}"
echo "11.2.0 ready three (152, 148, 150):"; run $T20 "$P/152-cross-axis-floor-and-chip.1120.patch" "$P/148-thumb-first-frame.1120.patch" "$P/150-held-fill-shape.1120.patch"
echo "11.2.0 152, 148, 150, then M-15 (without 149):"; run $T20 "$P/152-cross-axis-floor-and-chip.1120.patch" "$P/148-thumb-first-frame.1120.patch" "$P/150-held-fill-shape.1120.patch" "$P/M-15-touch-target.1120.patch"
echo "11.2.0 ports' 52b, then the six:"; run $T20 "$PP/52b-selected-chip-fill-and-rim.patch" "${mine20[@]}"
echo "11.2.0 the six, then 52b:"; run $T20 "${mine20[@]}" "$PP/52b-selected-chip-fill-and-rim.patch"
for o in sheet-rows/cure.patch sheet-rows/rows/mb-08.patch surfaces-1112/r167.patch surfaces-1112/r203.patch phone-register/cure.patch; do
  echo "11.2.0 $o, then the six:"; run $T20 "$DS/$o" "${mine20[@]}"
  echo "11.2.0 the six, then $o:"; run $T20 "${mine20[@]}" "$DS/$o"
done
echo "11.2.0 sheet-rows, r167.osr, r203.osr, then the six:"; run $T20 $DS/sheet-rows/cure.patch $DS/surfaces-1112/r167.over-sheet-rows.patch $DS/surfaces-1112/r203.over-sheet-rows.patch "${mine20[@]}"
echo "11.2.0 the six, sheet-rows, r167.osr, r203.osr:"; run $T20 "${mine20[@]}" $DS/sheet-rows/cure.patch $DS/surfaces-1112/r167.over-sheet-rows.patch $DS/surfaces-1112/r203.over-sheet-rows.patch
for o in sheet-rows/cure.patch phone-register/cure.patch; do
  echo "11.1.x $o, then the five:"; run $T12 "$DS/$o" "${mine12[@]}"
  echo "11.1.x the five, then $o:"; run $T12 "${mine12[@]}" "$DS/$o"
done
for t in $T20 $T12; do st=$(git -C $t status --porcelain); [ -z "$st" ] && echo "$(basename $t): working copy clean" || { echo "$(basename $t): -3 left: $st"; git -C $t clean -qfd; git -C $t checkout -q -- .; }; done
