#!/usr/bin/env bash
# bytes.sh: the library build (vite build, dist/) of trees/r4-base (v11.1.1) and
# trees/r4-cure, then tools/bytes.py over the two. Run under the guard, through seat.sh.
set -uo pipefail
cd "$(dirname "$0")"
T=../../trees
for t in r4-base r4-cure; do
  (cd $T/$t && node node_modules/vite/bin/vite.js build --logLevel warn) > logs/lib-$t.log 2>&1 || { echo "$t build failed"; exit 1; }
done
python3 ../../tools/bytes.py $T/r4-base/dist $T/r4-cure/dist > logs/lib-bytes.txt
tail -1 logs/lib-bytes.txt
