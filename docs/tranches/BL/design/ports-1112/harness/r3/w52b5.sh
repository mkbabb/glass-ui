#!/usr/bin/env bash
# w52b5.sh: cuts w52b5 (round 2's fill and rim with this round's clock, w52b~1, plus
# rim-registered.py as one more commit) in trees/h4 and trees/rc3, checks both trees cut
# the same patch, keeps the fourth cut in patches/superseded/, and writes the new one.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
# (the fourth cut was copied into patches/superseded/ on the first run; a rerun recuts the fifth)
for tree in h4 rc3; do
    P="$TREES/$tree"
    t "$P" checkout -q -f -B w52b5 w52b~1
    ( cd "$P" && python3 "$HERE/rim-registered.py" )
    t "$P" add -A src tests
    t "$P" commit -q -m "r52b round 3: the rim as a registered colour the state moves"
    t "$P" diff base w52b5 > "$HERE/w52b5-$tree.patch"
done
diff <(grep -v '^index ' "$HERE/w52b5-h4.patch") <(grep -v '^index ' "$HERE/w52b5-rc3.patch") && echo "same cut on both heads"
mv "$HERE/w52b5-h4.patch" "$R2/patches/52b-selected-chip-fill-and-rim.patch"
rm -f "$HERE/w52b5-rc3.patch"
for tree in h4 rc3; do t "$TREES/$tree" checkout -q -f chain; done
