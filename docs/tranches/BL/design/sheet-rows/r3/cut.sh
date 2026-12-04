#!/usr/bin/env bash
# cut.sh: writes round 3's patches from trees/sr3's branches (rows/mb-08.patch and cure.patch,
# rel to mb3; rows/mb-08.over-r203.patch, r203 to mb3o; rows/r203.over-mb-08.patch, mb3 to
# mb3o), then checks, in a private index (r3/readings/.idx-cut, read over each time), that
# each applies as named and that both orders give the one tree.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
t "$T" diff rel mb3 > "$SR/rows/mb-08.patch"
cp "$SR/rows/mb-08.patch" "$SR/cure.patch"
t "$T" diff r203 mb3o > "$SR/rows/mb-08.over-r203.patch"
t "$T" diff mb3 mb3o > "$SR/rows/r203.over-mb-08.patch"
cd "$SR"
shasum -a 256 rows/*.patch cure.patch
wc -c rows/*.patch cure.patch
t "$T" diff --stat rel mb3 | tail -16
echo "over r203: $(t "$T" diff --shortstat r203 mb3o)"
echo "r203 over mb-08: $(t "$T" diff --shortstat mb3 mb3o)"
IDX="$R3/readings/.idx-cut"
chk() {
    GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"; shift
    for p in "$@"; do GIT_INDEX_FILE="$IDX" t "$T" apply --cached "$p" || { echo "FAIL $p"; return 1; }; done
    GIT_INDEX_FILE="$IDX" t "$T" write-tree
}
echo "rel + mb-08: $(chk rel "$SR/rows/mb-08.patch") (mb3's tree $(t "$T" rev-parse 'mb3^{tree}'))"
echo "rel + r203 (200cf0db) + mb-08.over-r203: $(chk rel "$R3/readings/r203.200cf0db.patch" "$SR/rows/mb-08.over-r203.patch")"
echo "rel + mb-08 + r203.over-mb-08: $(chk rel "$SR/rows/mb-08.patch" "$SR/rows/r203.over-mb-08.patch") (mb3o's tree $(t "$T" rev-parse 'mb3o^{tree}'))"
