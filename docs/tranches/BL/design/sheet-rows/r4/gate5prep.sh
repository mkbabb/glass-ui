#!/usr/bin/env bash
# gate5prep.sh: bring rel2 and mb5o (the head at 237e9fa69, and MB-08 over row 203 there) into
# trees/sr4g for the exits gate. The tree stays on rel.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
G="$TREES/sr4g"
[ -z "$(t "$G" status --porcelain)" ] || { echo "refused: $G is not clean" >&2; exit 9; }
t "$G" fetch -q origin
for b in rel2 mb5o; do t "$G" branch -q -f "$b" "origin/$b"; done
t "$G" branch -v | cat
