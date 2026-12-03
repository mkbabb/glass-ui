#!/usr/bin/env bash
# bytes6c.sh: glass's library build (vite build, dist/) of trees/k6-r113 (11.1.3) and
# trees/k6-r113c (11.1.3 with the merged form), tools/bytes.py over the two, the eager-closure
# reader, and daraksha (origin/master, trees/k6-daraksha, its modules linked from the
# daraksha-wt/deploy-cur worktree, glass seated as a copy) built on each through its own
# check-budget.mjs (the builder's harness/r2/daraksha/daraksha-budget.sh). Run under the
# guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
T="$(cd ../trees && pwd)"; D2=../harness/r2/daraksha; REC="$(pwd)/logs/budget"
mkdir -p "$REC"
for t in k6-r113 k6-r113c; do
  (cd "$T/$t" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$t.log" 2>&1 || { echo "$t lib build failed"; exit 1; }
done
python3 -I ../tools/bytes.py "$T/k6-r113/dist" "$T/k6-r113c/dist" > "$REC/lib-bytes.txt"
for t in k6-r113 k6-r113c; do node $D2/closure.mjs "$T/$t/dist" tooltip.js dock.js motion-core.js > "$REC/closure-$t.txt" 2>&1; done
for t in k6-r113 k6-r113c; do $D2/daraksha-budget.sh "$T/k6-daraksha" "$T/$t" "$t" "$REC"; done
tail -1 "$REC/lib-bytes.txt"; grep -h 'total\|Scripture\|exit\|FAIL' "$REC"/k6-r113*.check-budget.txt
