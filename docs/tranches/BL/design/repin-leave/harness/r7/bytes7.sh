#!/usr/bin/env bash
# bytes7.sh (repin-leave round 7): glass's library build (vite build, dist/) of trees/r7-r113
# (11.1.3) and trees/r7-land (11.1.3 with the landing form); tools/bytes.py over the two; the
# eager-closure reader; daraksha (origin/master 2ae018b, trees/r7-daraksha) built on each
# through its own check-budget.mjs (harness/r2/daraksha/daraksha-budget.sh); and keyframes'
# embed (kf62g 4519dce8, trees/r7-kf) built on each (vite build --mode gh-pages-embed) and read
# by probe-embed.mjs as its embed-weight spec reads it. Glass is seated in each site's tree as a
# copy (package.json and dist). Run under the guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
T="$(cd ../../trees && pwd)"; D2=../r2/daraksha; REC="$(pwd)/logs/budget"
mkdir -p "$REC"
for t in r7-r113 r7-land; do
  (cd "$T/$t" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$t.log" 2>&1 || { echo "$t lib build failed"; exit 1; }
done
python3 -I ../../tools/bytes.py "$T/r7-r113/dist" "$T/r7-land/dist" > "$REC/lib-bytes.txt"
node $D2/styles-bytes.mjs "$T/r7-r113/dist" "$T/r7-land/dist" > "$REC/styles.txt" 2>&1
for t in r7-r113 r7-land; do node $D2/closure.mjs "$T/$t/dist" tooltip.js dock.js motion-core.js > "$REC/closure-$t.txt" 2>&1; done
for t in r7-r113 r7-land; do $D2/daraksha-budget.sh "$T/r7-daraksha" "$T/$t" "$t" "$REC"; done
rm -f "$REC/embed.jsonl"
for t in r7-r113 r7-land; do
  G="$T/r7-kf/node_modules/@mkbabb/glass-ui"
  rm -rf "$G"; mkdir -p "$G"; cp "$T/$t/package.json" "$G/"; cp -R "$T/$t/dist" "$G/dist"
  (cd "$T/r7-kf" && rm -rf dist/gh-pages/embed && node node_modules/vite/bin/vite.js build --mode gh-pages-embed --logLevel warn) > "$REC/kf-embed-$t.log" 2>&1 || { echo "$t embed build failed"; continue; }
  node ./probe-embed.mjs "$T/r7-kf/dist/gh-pages" "$t" "$REC/embed.jsonl" >> "$REC/kf-embed-$t.log" 2>&1 || echo "$t embed read failed"
done
tail -1 "$REC/lib-bytes.txt"; grep -h 'total\|Scripture\|exit' "$REC"/r7-*.check-budget.txt; cat "$REC/embed.jsonl" | cut -c1-200
