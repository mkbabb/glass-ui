#!/usr/bin/env bash
# patch-compare.sh: each lane's rows on release/11.4.0 against its cure.patch, every added and
# removed line compared, sorted. Read-only; output readings/patch-compare.txt.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui; D=$R/docs/tranches
X=$(mktemp -d) || exit 2; trap 'rm -rf "$X"' EXIT
norm() { /usr/bin/grep -aE '^[+-]' | /usr/bin/grep -avE '^(\+\+\+|---)' | LC_ALL=C sort; }
while read -r d a b; do
  echo "== $d $a..$b, cure.patch $(shasum -a 256 "$D/$d/cure.patch" | cut -c1-16)"
  git -C "$R" diff "$a" "$b" | norm > "$X/branch"; norm < "$D/$d/cure.patch" > "$X/patch"
  same=$(LC_ALL=C comm -12 "$X/branch" "$X/patch" | wc -l | tr -d ' ')
  echo "lines: branch $(wc -l < "$X/branch" | tr -d ' '), cure.patch $(wc -l < "$X/patch" | tr -d ' '), the same $same"
  diff "$X/branch" "$X/patch" | /usr/bin/grep -E '^[<>]' | head -40
done <<'P'
BL/design/rows-1140 6d061ebb1 e5da99e86
BM/build/bm-3 f9a293631 189591155
BM/build/bm-13 a42bf51d3 2128a9730
BM/build/bm-5 2128a9730 6a1cf915b
BM/build/bm-6 5c634b0fe 582d36fc3
P
