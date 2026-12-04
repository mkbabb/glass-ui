#!/usr/bin/env bash
# ports.sh: the five 11.1.x cuts over ports' 11.1.x order, on a scratch index, and the
# order with 146's 11.1.x cut. Writes ports.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P=$D/slider-1112/patches; PP=$D/ports-1112/patches; B=$D/slider-1112/trees/crit4-12
[ -d "$B/.git" ] && [ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ]
S=${SCRATCH:?}; OUT=$D/slider-1112/record/critic-r4/ports.txt; : > "$OUT"
try(){ local n; n=$(basename "$2")
  if git -C "$1" apply --cached "$2" 2>/dev/null; then echo "  $n: applies" >> "$OUT"
  elif git -C "$1" apply --cached -3 "$2" >/dev/null 2>&1; then echo "  $n: applies with -3" >> "$OUT"
  else echo "  $n: DOES NOT APPLY" >> "$OUT"; git -C "$1" apply --cached --check "$2" 2>&1 | head -2 | sed 's/^/     /' >> "$OUT" || true; fi; }
order=(44-select-chevron-own-trigger 45-select-command-coarse-floor 47-indicator-layout-pixels 48-disclosure-armed 51-dock-cap-scroll-timeline 52a-no-overshoot-past-panel 53-static-dock-hairline 54-pager-never-run-destination 60-dock-compact-slop 61-aurora-fallback-ellipse 62-paper-grid-knob 64a-dock-holds-under-resting-pointer)
over=(149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112)
for p in "${order[@]}"; do echo "  $(stat -f '%Sm' -t '%m-%d %H:%M' "$PP/$p.patch") $p" >> "$OUT"; done
echo "== ports' twelve, then the five (over-ports cuts of 152 and 150)" >> "$OUT"
export GIT_INDEX_FILE=$S/idx-p1; git -C "$B" read-tree base
for p in "${order[@]}"; do try "$B" "$PP/$p.patch"; done
for m in "${over[@]}"; do try "$B" "$P/$m.patch"; done
git -C "$B" write-tree > "$S/tree-rows4p"; echo "  tree $(cat "$S/tree-rows4p")" >> "$OUT"
unset GIT_INDEX_FILE
echo "== bare five, then ports' twelve" >> "$OUT"
export GIT_INDEX_FILE=$S/idx-p2; git -C "$B" read-tree base
for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112 148-thumb-first-frame.1112 150-held-fill-shape.1112 219-no-carriers-disabled-press.1112; do try "$B" "$P/$m.patch"; done
for p in "${order[@]}"; do try "$B" "$PP/$p.patch"; done
unset GIT_INDEX_FILE
[ -z "$(git -C "$B" status --porcelain)" ] && echo "== left clean" >> "$OUT"
