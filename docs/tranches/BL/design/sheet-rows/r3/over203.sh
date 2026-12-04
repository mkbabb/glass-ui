#!/usr/bin/env bash
# over203.sh: row 203 (the surfaces lane's r203.patch as it stands) on rel (branch r203), then
# this MB-08 over it with a three-way apply (branch mb3o), left with its conflicts for the
# hand merge. Copies the r203 patch read into r3/readings with its sha256.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
S="$BL/design/surfaces-1112"
R="$R3/readings"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
t "$T" diff rel mb3 > "$R/mb-08.cand.patch"
echo "candidate mb-08 $(shasum -a 256 "$R/mb-08.cand.patch")"
H=$(shasum -a 256 "$S/r203.patch" | cut -c1-8); cp "$S/r203.patch" "$R/r203.$H.patch"
echo "r203 $(shasum -a 256 "$S/r203.patch") $(stat -f %Sm "$S/r203.patch")"
t "$T" checkout -q -B r203 rel
t "$T" apply --check "$R/r203.$H.patch" && echo "r203 applies plain on rel"
t "$T" apply "$R/r203.$H.patch"; t "$T" add -A; t "$T" commit -q -m "surfaces row 203 ($H)"
echo "== r203.patch over mb3:"
t "$T" checkout -q mb3
t "$T" apply --check "$R/r203.$H.patch" 2>&1 | head -5 || true
O=$(shasum -a 256 "$S/r203.over-sheet-rows.patch" | cut -c1-8)
echo "== r203.over-sheet-rows.patch ($O, $(stat -f %Sm "$S/r203.over-sheet-rows.patch")) over mb3:"
t "$T" apply --check "$S/r203.over-sheet-rows.patch" 2>&1 | head -5 || true
echo "== mb-08 over r203 (-3):"
t "$T" checkout -q -B mb3o r203
t "$T" apply -3 "$R/mb-08.cand.patch" 2>&1 | tail -12 || true
t "$T" status --short | cat
