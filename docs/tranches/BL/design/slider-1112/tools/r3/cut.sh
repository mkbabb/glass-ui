#!/usr/bin/env bash
# cut.sh: writes round 3's changed patches from the per-row commits rows.sh builds: each
# file keeps round 2's first four lines (record/r2-patches: the row's title and its head) and takes the commit's
# diff. 152 and 148 are not rewritten: their hunks are round 2's, and they apply over the
# new 149 as they are (landing.sh).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$D/patches
T20=$D/trees/r2-20 T12=$D/trees/r2-12
for t in "$T20" "$T12"; do [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
cut() { # tree branch row-prefix file
  local tree=$1 br=$2 row=$3 file=$4 c head
  c=$(git -C "$tree" log --format=%H --grep="^$row: " "base..$br" | head -1)
  [ -n "$c" ] || c=$(git -C "$tree" log --format=%H --grep="^$row: " "ports12..$br" | head -1)
  [ -n "$c" ] || { echo "no commit for $row on $br"; exit 3; }
  { head -4 "$D/record/r2-patches/$file"; git -C "$tree" diff --no-color "$c^" "$c"; } > "$P/$file.new"
  mv "$P/$file.new" "$P/$file"
  echo "$file <- $br $(git -C "$tree" rev-parse --short "$c")"
}
cut "$T20" rows3 149 149-touch-intent.1120.patch
cut "$T20" rows3 150 150-held-fill-shape.1120.patch
cut "$T20" rows3 219 219-no-carriers-disabled-press.1120.patch
cut "$T20" rows3 M M-15-touch-target.1120.patch
cut "$T12" rows3 149 149-touch-intent.1112.patch
cut "$T12" rows3 150 150-held-fill-shape.1112.patch
cut "$T12" rows3 219 219-no-carriers-disabled-press.1112.patch
cut "$T12" rows3p 150 150-held-fill-shape.1112-over-ports.patch
