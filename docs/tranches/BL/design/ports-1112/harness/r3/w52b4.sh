#!/usr/bin/env bash
# w52b4.sh: cuts w52b4 (round 2's fill and rim with this round's clock, w52b~1, plus
# rim-longhands.py as one more commit) in trees/h4 and trees/rc3, checks both trees cut
# the same patch, keeps the third cut in patches/superseded/, and writes the new one.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
cp "$R2/patches/52b-selected-chip-fill-and-rim.patch" "$R2/patches/superseded/52b-selected-chip-fill-and-rim.r3-registered.patch"
for tree in h4 rc3; do
    P="$TREES/$tree"
    t "$P" checkout -q -f -B w52b4 w52b~1
    ( cd "$P" && python3 "$HERE/rim-longhands.py" )
    t "$P" add -A src tests
    t "$P" commit -q -m "r52b round 3: the register's border as longhands"
    t "$P" diff base w52b4 > "$HERE/w52b4-$tree.patch"
done
diff <(grep -v '^index ' "$HERE/w52b4-h4.patch") <(grep -v '^index ' "$HERE/w52b4-rc3.patch") && echo "same cut on both heads"
mv "$HERE/w52b4-h4.patch" "$R2/patches/52b-selected-chip-fill-and-rim.patch"
rm -f "$HERE/w52b4-rc3.patch"
for tree in h4 rc3; do t "$TREES/$tree" checkout -q -f chain; done
