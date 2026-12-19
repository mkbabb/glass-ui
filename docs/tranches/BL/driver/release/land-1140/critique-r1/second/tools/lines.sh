#!/bin/bash
# lines.sh: each lane's range on release/11.4.0 against its cure.patch, every added and removed
# line as a sorted multiset; prints the lines on one side only.
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches
pick() { grep -E '^[-+]' | grep -vE '^(\+\+\+|---) ' | sort; }
cmp1() { # name from to patch
  a=$(mktemp); b=$(mktemp)
  git -C $G diff "$2" "$3" | pick > "$a"
  pick < "$4" > "$b"
  echo "$1: range $(wc -l < "$a") lines, patch $(wc -l < "$b") lines, only in range $(comm -23 "$a" "$b" | wc -l), only in patch $(comm -13 "$a" "$b" | wc -l)"
  comm -3 "$a" "$b" | head -8
  rm -f "$a" "$b"
}
cmp1 rows 6d061ebb1 e5da99e86 $D/BL/design/rows-1140/cure.patch
cmp1 bm3 f9a293631 189591155 $D/BM/build/bm-3/cure.patch
cmp1 bm13 a42bf51d3 2128a9730 $D/BM/build/bm-13/cure.patch
cmp1 bm5 2128a9730 6a1cf915b $D/BM/build/bm-5/cure.patch
cmp1 bm6 5c634b0fe 582d36fc3 $D/BM/build/bm-6/cure.patch
