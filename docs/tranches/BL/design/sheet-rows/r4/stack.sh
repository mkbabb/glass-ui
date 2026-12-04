#!/usr/bin/env bash
# stack.sh: in trees/sr4, branch st: rel with the surfaces lane's patches as they stand, in their
# LANDING's order (85, 67, 65, 71, 68, 203, 167, 218, 86); then tries MB-08 (the diff r203..mb4o)
# over it, three-way, on branch mb4s, and lists what conflicts. The tree is left on mb4s with
# any conflict for a hand merge, or on mb4 when there is none.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
t "$T" checkout -q -B st rel
for r in 85 67 65 71 68 203 167 218 86; do
  p="$SU/r$r.patch"
  echo "r$r $(shasum -a 256 "$p" | cut -c1-16) $(stat -f %Sm -t %H:%M "$p")"
  t "$T" apply "$p"; t "$T" add -A; t "$T" commit -q -m "surfaces r$r"
done
echo "st tree $(t "$T" rev-parse 'st^{tree}')"
t "$T" diff r203 mb4o > "$R4/readings/mb4-over-r203.diff"
t "$T" checkout -q -B mb4s st
if t "$T" apply -3 "$R4/readings/mb4-over-r203.diff"; then echo "applies three-way clean"; else echo "conflicts:"; t "$T" diff --name-only --diff-filter=U; fi
t "$T" status --short | head -20
