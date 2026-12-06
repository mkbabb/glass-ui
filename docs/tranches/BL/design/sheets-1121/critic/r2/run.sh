#!/usr/bin/env bash
# run.sh <engine> <port> <tag> <groups> <labels>: serves trees/k2-dist on <port>, runs
# critic/r2/probe.mjs, writes critic/r2/<tag>.json and stops the server on exit. Under the guard:
#   guarded --timeout 30 -- bash critic/r2/run.sh chromium 5301 kc1 cap,lean rel,handover,cure
#   guarded --exclusive webkit --timeout 20 -- bash critic/r2/run.sh webkit 5302 kw1 cap,lean rel,cure
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r2/lib.sh
engine=$1; port=$2; tag=$3; groups=$4; labels=$5
node "$REC/tools/serve.mjs" "$TREES/k2-dist" "$port" > "$CR/serve-$tag.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) $engine $tag $groups on $labels"
node "$CR/probe.mjs" "$engine" "$port" "$CR/$tag.json" "$groups" "$labels"
echo "== $(date +%T) done"
