#!/usr/bin/env bash
# run.sh: glass's library build of v11.1.1 and of the cure, daraksha (origin/master) built on
# each with its own check-budget.mjs, and the byte readers. Run under the guard.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/../../../trees" && pwd)"
REC="$HERE/../logs/budget"
mkdir -p "$REC"
STATUS=0
for t in base cure; do
  (cd "$T/$t" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn > "$REC/lib-$t.log" 2>&1) \
    && echo "lib $t built" || { echo "lib $t failed"; STATUS=1; }
done
python3 -I "$HERE/../../../tools/bytes.py" "$T/base/dist" "$T/cure/dist" > "$REC/lib-bytes.txt" 2>&1
node "$HERE/styles-bytes.mjs" "$T/base/dist" "$T/cure/dist" > "$REC/styles.txt" 2>&1
for t in base cure; do
  node "$HERE/closure.mjs" "$T/$t/dist" tooltip.js dock.js motion-core.js > "$REC/closure-$t.txt" 2>&1
done
for t in base cure; do
  "$HERE/daraksha-budget.sh" "$T/daraksha" "$T/$t" "$t" "$REC" || STATUS=1
done
python3 -I "$HERE/attrib-diff.py" "$REC/base.attrib.json" "$REC/base.bytes.json" "$REC/cure.attrib.json" "$REC/cure.bytes.json" > "$REC/entry-diff.txt" 2>&1
exit $STATUS
