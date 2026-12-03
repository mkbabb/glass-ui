#!/usr/bin/env bash
# w146.sh: rebuilds w146 in trees/h4 and trees/rc3 from base, round 2's cut of row 146 for
# that head, and ring-press.py (row 210's press half), commits it as "r146 round 3", and
# writes the row's patch for that head into patches/.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
D="$R2/patches"
for tree in h4 rc3; do
    P="$TREES/$tree"
    if [ "$tree" = rc3 ]; then cut=146-range-end-and-command-field-rings.over-M-12; else cut=146-range-end-and-command-field-rings; fi
    t "$P" checkout -q -f -B w146 base
    t "$P" apply --index "$D/superseded/$cut.r2.patch"
    ( cd "$P" && python3 "$HERE/ring-press.py" )
    t "$P" add -A src tests
    t "$P" commit -q -m "r146 round 3"
    t "$P" diff base w146 > "$D/$cut.patch"
    echo "$tree: w146 $(t "$P" rev-parse --short w146); $(grep -c '^diff --git' "$D/$cut.patch") files in $cut.patch"
done
