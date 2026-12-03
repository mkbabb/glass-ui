#!/usr/bin/env bash
# bytes.sh (the round-7 critic) <glass-tree>...: glass's library build (vite build, dist/) of
# each tree, then daraksha (origin/master 2ae018b, trees/c7-daraksha) built on each through
# its own check-budget.mjs (harness/r2/daraksha/daraksha-budget.sh). Logs in
# critic7/logs/budget. Takes this seat's lock. Run under the guard.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
L="$(pwd)/.seat"
while ! mkdir "$L" 2>/dev/null; do
  owner=$(cat "$L/pid" 2>/dev/null || echo)
  if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$L"; continue; fi
  sleep 5
done
echo $$ > "$L/pid"
trap 'rm -rf "$L"' EXIT
D2="$(cd ../harness/r2/daraksha && pwd)"; REC="$(pwd)/logs/budget"; DT="$(cd ../trees/c7-daraksha && pwd)" || exit 2
mkdir -p "$REC"
for tree in "$@"; do
  T="$(cd "$tree" && pwd)" || exit 2; name=$(basename "$T")
  (cd "$T" && rm -rf dist && node node_modules/vite/bin/vite.js build --logLevel warn) > "$REC/lib-$name.log" 2>&1 || { echo "$name lib build failed"; continue; }
  node "$D2/closure.mjs" "$T/dist" tooltip.js dock.js motion-core.js > "$REC/closure-$name.txt" 2>&1
  "$D2/daraksha-budget.sh" "$DT" "$T" "$name" "$REC"
done
grep -h -i 'total\|Scripture\|exit\|over\|fail' "$REC"/*.check-budget.txt
