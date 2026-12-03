#!/usr/bin/env bash
# bytes6.sh: round 5's bytes5.sh for round 6: glass's library build (vite build, dist/) of
# trees/r6-base (v11.1.1) and trees/r6-cure, tools/bytes.py over the two, the stylesheet and
# eager-closure readers, and daraksha (origin/master b32d598, trees/r6-daraksha, its
# modules linked from the daraksha-wt/deploy-cur worktree, glass seated as a copy) built on
# the cure through its own check-budget.mjs (round 2's daraksha-budget.sh). The v11.1.1
# daraksha build is round 5's (the same daraksha commit and glass base). Run under the
# guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
T="$(cd ../../trees && pwd)"; D2=../r2/daraksha; REC="$(pwd)/logs/budget"
mkdir -p "$REC"
for t in r6-base r6-cure; do
  (cd "$T/$t" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$t.log" 2>&1 || { echo "$t lib build failed"; exit 1; }
done
python3 -I ../../tools/bytes.py "$T/r6-base/dist" "$T/r6-cure/dist" > "$REC/lib-bytes.txt"
node $D2/styles-bytes.mjs "$T/r6-base/dist" "$T/r6-cure/dist" > "$REC/styles.txt" 2>&1
for t in r6-base r6-cure; do node $D2/closure.mjs "$T/$t/dist" tooltip.js dock.js motion-core.js > "$REC/closure-$t.txt" 2>&1; done
$D2/daraksha-budget.sh "$T/r6-daraksha" "$T/r6-cure" r6-cure "$REC"
python3 -I $D2/attrib-diff.py ../r5/logs/budget/r5-base.attrib.json ../r5/logs/budget/r5-base.bytes.json "$REC/r6-cure.attrib.json" "$REC/r6-cure.bytes.json" > "$REC/entry-diff.txt" 2>&1
tail -1 "$REC/lib-bytes.txt"; grep -h 'total\|Scripture\|exit' "$REC"/r6-cure.check-budget.txt
