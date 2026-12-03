#!/usr/bin/env bash
# w52b3.sh: cuts w52b3 (w52b with rim-register.py as one more commit) in trees/h4 and
# trees/rc3, checks both trees cut the same patch, and writes it into patches/. The
# previous cut is kept as patches/superseded/52b-selected-chip-fill-and-rim.r3-notation.patch.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
# (the copy of the second cut was taken here once, and moved into patches/superseded/)
for tree in h4 rc3; do
    P="$TREES/$tree"
    t "$P" checkout -q -f -B w52b3 w52b
    ( cd "$P" && python3 "$HERE/rim-register.py" )
    t "$P" add -A src tests
    t "$P" commit -q -m "r52b round 3: the rim from a registered colour"
    t "$P" diff base w52b3 > "$HERE/w52b3-$tree.patch"
done
diff <(grep -v '^index ' "$HERE/w52b3-h4.patch") <(grep -v '^index ' "$HERE/w52b3-rc3.patch") && echo "same cut on both heads"
mv "$HERE/w52b3-h4.patch" "$R2/patches/52b-selected-chip-fill-and-rim.patch"
rm -f "$HERE/w52b3-rc3.patch"
for tree in h4 rc3; do t "$TREES/$tree" checkout -q -f chain; done
