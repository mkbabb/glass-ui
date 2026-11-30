#!/usr/bin/env bash
# bytes5.sh: glass's library build (vite build, dist/) of trees/r5-base (v11.1.1) and
# trees/r5-cure, tools/bytes.py over the two, the stylesheet and eager-closure readers, and
# daraksha (origin/master b32d598, trees/r5-daraksha) built on each through its own
# check-budget.mjs (round 2's daraksha-budget.sh). Run under the guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")"
T="$(cd ../../trees && pwd)"; D2=../r2/daraksha; REC="$(pwd)/logs/budget"
mkdir -p "$REC"
for t in r5-base r5-cure; do
  (cd $T/$t && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$t.log" 2>&1 || { echo "$t lib build failed"; exit 1; }
done
python3 -I ../../tools/bytes.py $T/r5-base/dist $T/r5-cure/dist > "$REC/lib-bytes.txt"
node $D2/styles-bytes.mjs $T/r5-base/dist $T/r5-cure/dist > "$REC/styles.txt" 2>&1
for t in r5-base r5-cure; do node $D2/closure.mjs $T/$t/dist tooltip.js dock.js motion-core.js > "$REC/closure-$t.txt" 2>&1; done
for t in r5-base r5-cure; do $D2/daraksha-budget.sh $T/r5-daraksha $T/$t $t "$REC"; done
python3 -I $D2/attrib-diff.py "$REC/r5-base.attrib.json" "$REC/r5-base.bytes.json" "$REC/r5-cure.attrib.json" "$REC/r5-cure.bytes.json" > "$REC/entry-diff.txt" 2>&1
tail -1 "$REC/lib-bytes.txt"; grep -h 'total\|FAIL\|exit' "$REC"/r5-*.check-budget.txt
