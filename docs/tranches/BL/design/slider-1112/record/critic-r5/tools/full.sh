#!/usr/bin/env bash
# full.sh <tree> <branch>...: the whole vitest suite (npm test's config, --maxWorkers=2) on
# each branch of a critic tree, one after another. Run it under the guard. Checkouts only as
# git -C <tree>, after the path check. Writes record/critic-r5/full-<tree>-<branch>.txt and
# .fail (the failing tests, sorted).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/critic-r5
T=$1; shift
case "$T" in "$D"/trees/crit5-20|"$D"/trees/crit5-12) ;; *) echo "refused: $T"; exit 9 ;; esac
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T"; exit 9; }
for br in "$@"; do
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
  git -C "$T" checkout -q "$br"
  out=$O/full-$(basename "$T")-$br
  start=$(date +%s)
  ( cd "$T" && npx vitest run --maxWorkers=2 > "$out.txt" 2>&1 ) || true
  grep -E '^ +(FAIL|×) ' "$out.txt" | sed -E 's/ [0-9]+ms$//' | sort -u > "$out.fail" || true
  echo "$(basename "$T") $br: $(grep -E '^ +Tests ' "$out.txt" | sed 's/^ *//') in $(( $(date +%s) - start )) s"
done
git -C "$T" checkout -q cure
