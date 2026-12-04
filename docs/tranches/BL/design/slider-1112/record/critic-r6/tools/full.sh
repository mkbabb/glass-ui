#!/usr/bin/env bash
# full.sh: the whole suite (--maxWorkers=2) on crit6-20's `base` and `cure` and crit6-12's
# `cure`, one after another. Checkouts only as git -C <tree>, after the path check. Leaves
# each tree clean on `cure`. Run under the guard as a heavy run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r6
chk() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] && [ -z "$(git -C "$1" status --porcelain)" ] || { echo "refused: $1"; exit 9; }; }
sum() { grep -E '^ +(Test Files|Tests) ' "$1" | sed 's/^ *//' | tr '\n' ' '; }
for pair in crit6-20:base crit6-20:cure crit6-12:cure; do
  tree=${pair%%:*} br=${pair##*:} T=$D/trees/$tree; chk "$T"
  git -C "$T" checkout -q "$br"
  out=$O/full-$tree-$br
  ( cd "$T" && npx vitest run --maxWorkers=2 > "$out.txt" 2>&1 ) || true
  grep -E '^ +(FAIL|×) ' "$out.txt" | sed -E 's/ [0-9]+ms$//' | sort -u > "$out.fail" || true
  echo "$tree $br whole suite: $(sum "$out.txt")"
  chk "$T"; git -C "$T" checkout -q cure
done
