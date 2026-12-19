#!/bin/bash
set -euo pipefail
G=/Users/mkbabb/Programming/glass-ui
C=$G/docs/tranches/BL/driver/release/land-1140/trees/c-head
[ -d "$C/.git" ]
for pair in base:6d061ebb1 rows-cure:e5da99e86 rows-fix:f9a293631 bm3-cure:189591155 bm3-fix:a42bf51d3 bm5-cure:6a1cf915b bm5-fix:c27c5a94f bm6-cure:582d36fc3 bm6-fix:db59ac59f land:11d827d9f head-alias:11d827d9f critic-trial:11d827d9f; do
  b=${pair%%:*}; r=${pair##*:}
  out="$b vs $r:"
  for p in src tests demo scripts package.json; do
    a=$(git -C $G rev-parse "$r:$p"); c=$(git -C $C rev-parse "$b:$p")
    [ "$a" = "$c" ] && out="$out $p=same" || out="$out $p=DIFF"
  done
  echo "$out"
done
