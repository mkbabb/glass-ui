#!/bin/bash
# both.sh: types, package and demo, for branch on-lanes and then cure, from trees/tree.
P=$(cd "$(dirname "$0")/.." && pwd); T=$P/trees/tree
for b in on-lanes cure; do
  bash "$P/tools/g.sh" checkout -q $b || exit 1
  (cd "$T" && ~/.claude/guard/guarded --timeout 20 -- npm run -s typecheck) > "$P/readings/types-$b.txt" 2>&1; echo "types $b exit $? $(date +%H:%M:%S)"
  bash "$P/tools/build.sh" $b all 2>&1 | grep -v WARNING | tail -4
done
