#!/usr/bin/env bash
# w52b.sh: adds rim-notation.py to w52b in trees/h4 and trees/rc3 as one more commit,
# checks both trees cut the same patch, and writes it into patches/.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
for tree in h4 rc3; do
    P="$TREES/$tree"
    t "$P" checkout -q -f w52b
    ( cd "$P" && python3 "$HERE/rim-notation.py" )
    t "$P" add -A src tests
    t "$P" commit -q -m "r52b round 3: the rim in the resting rim's notation"
    t "$P" diff base w52b > "$HERE/w52b-$tree.patch"
done
diff <(grep -v '^index ' "$HERE/w52b-h4.patch") <(grep -v '^index ' "$HERE/w52b-rc3.patch") && echo "same cut on both heads"
mv "$HERE/w52b-h4.patch" "$R2/patches/52b-selected-chip-fill-and-rim.patch"
rm -f "$HERE/w52b-rc3.patch"
for tree in h4 rc3; do t "$TREES/$tree" checkout -q -f chain; done
