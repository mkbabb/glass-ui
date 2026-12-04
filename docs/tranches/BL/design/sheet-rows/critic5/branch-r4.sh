#!/usr/bin/env bash
# branch-r4.sh: adds mbo4 (r203 + round 4's rows/mb-08.over-r203.patch) to trees/critic5, for
# reading round 5's new cells against round 4's source.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic5/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" checkout -q -b mbo4 r203
t "$T" apply "$SR/r4/rows/mb-08.over-r203.patch"
t "$T" add -A; t "$T" commit -q -m mbo4
echo "mbo4 tree $(t "$T" rev-parse 'mbo4^{tree}')"
t "$T" checkout -q rel
