#!/usr/bin/env bash
# cut.sh: writes round 5's patches from the per-row commits rows.sh builds. Each file keeps
# round 4's title line (record/r4-patches) and names its head; the body is the commit's diff.
#   11.2.0: 149, 219 and M-15 from trees/r5-20 base..rows5, over release/11.2.0 at b3939cbb8.
#   11.1.x: 149 and 219 from trees/r2-12 base..rows5, over release/11.1.2 at 7d760cd54.
# The 11.1.x files of 152, 148 and 150, their over-ports cuts and the landed .1120 files of
# 152, 148 and 150 are round 4's (round 3's), unchanged.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$D/patches
R4=$D/record/r4-patches
T20=$D/trees/r5-20 T12=$D/trees/r2-12
for t in "$T20" "$T12"; do [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
HEAD20="For release/11.2.0 at b3939cbb8 (rc.3, 11.1.4 merged forward, the ports lane's 11.2.0 rows, the spring arrival clock, the pressed trigger's squish, this lane's 152, 148 and 150, then the sheet and phone lanes' five commits). Apply with git apply from the repo root, in the order LANDING.md gives."
cut() { # tree branch-range row file head-line
  local tree=$1 range=$2 row=$3 file=$4 headline=$5 c
  c=$(git -C "$tree" log --format=%H --grep="^$row: " "$range" | head -1)
  [ -n "$c" ] || { echo "no commit for $row in $range"; exit 3; }
  { head -2 "$R4/$file"; echo "$headline"; echo; git -C "$tree" diff --no-color "$c^" "$c"; } > "$P/$file.new"
  mv "$P/$file.new" "$P/$file"
  echo "$file <- $range $(git -C "$tree" rev-parse --short "$c")"
}
same12() { sed -n 3p "$R4/$1"; }
cut "$T20" base..rows5 149 149-touch-intent.1120.patch "$HEAD20"
cut "$T20" base..rows5 219 219-no-carriers-disabled-press.1120.patch "$HEAD20"
cut "$T20" base..rows5 M M-15-touch-target.1120.patch "$HEAD20"
cut "$T12" base..rows5 149 149-touch-intent.1112.patch "$(same12 149-touch-intent.1112.patch)"
cut "$T12" base..rows5 219 219-no-carriers-disabled-press.1112.patch "$(same12 219-no-carriers-disabled-press.1112.patch)"
