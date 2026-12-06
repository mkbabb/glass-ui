#!/usr/bin/env bash
# seq.sh: applies the row patches one over another on rel in trees/s1 (plain git apply, then a
# three-way apply where plain fails), compares the result's tree with the cure's, and puts the
# tree back on rel, clean.
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
T=$TREES/s1
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q -B probe-apply rel
for p in sheet-wheel armed-ctx d15-handover off-scrim; do
  if t "$T" apply "$REC/rows/$p.patch" 2>/dev/null; then echo "applies over the ones before: $p"
  elif t "$T" apply --3way "$REC/rows/$p.patch" >/dev/null 2>&1; then echo "needs a three-way apply: $p (unmerged: $(t "$T" diff --name-only --diff-filter=U | tr '\n' ' '))"
  else echo "does not apply over the ones before, even three-way: $p"; fi
done
t "$T" add -A
echo "tree after the four: $(t "$T" write-tree | cut -c1-12); the cure's: $(t "$T" rev-parse --short=12 'cure^{tree}')"
t "$T" reset -q --hard rel
t "$T" checkout -q rel
t "$T" branch -q -D probe-apply
t "$T" status --short | head -3
