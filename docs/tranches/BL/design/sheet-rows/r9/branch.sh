#!/usr/bin/env bash
# branch.sh: mb9 = mb (round 6's cut) with round 9's change (s1.py), one commit; prints the
# change as r9/round9.diff. The tree ends on mb9, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
t "$T" checkout -q -B mb9 mb
python3 -I "$R9/s1.py" "$T"
t "$T" add -A; t "$T" commit -q -m "mb9: a menu or a drag the page cancels leaves the press to its release"
t "$T" diff mb mb9 > "$R9/round9.diff"
echo "mb9 $(t "$T" rev-parse --short mb9) tree $(t "$T" rev-parse 'mb9^{tree}')"
t "$T" diff --stat mb mb9 | cat
