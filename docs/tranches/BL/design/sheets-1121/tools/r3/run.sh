#!/usr/bin/env bash
# run.sh <engine> <port> <tag> <groups> <labels>: serves trees/k2-dist on <port>, runs
# tools/r3/probe.mjs, writes readings/r3/<tag>.json and stops the server on exit. Under the guard:
#   guarded --exclusive webkit --timeout 20 -- bash tools/r3/run.sh webkit 5331 w3 cap,diag rel,h3
#   guarded --timeout 30 -- bash tools/r3/run.sh chromium 5332 c3 cap,captouch rel,h3
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r3/lib.sh
engine=$1; port=$2; tag=$3; groups=$4; labels=$5
node "$REC/tools/serve.mjs" "$DIST" "$port" > "$RD/serve-$tag.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) $engine $tag $groups on $labels"
node "$R3/probe.mjs" "$engine" "$port" "$RD/$tag.json" "$groups" "$labels"
echo "== $(date +%T) done"
