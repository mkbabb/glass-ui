#!/usr/bin/env bash
# run.sh <engine> <port> <tag> <groups> <labels>: serves trees/k3-dist on <port>, runs
# critic/r3/probe.mjs, writes critic/r3/<tag>.json and stops the server on exit. Under the guard:
#   guarded --exclusive webkit --timeout 20 -- bash critic/r3/run.sh webkit 5341 kw1 cap,diag rel,cure3
#   guarded --timeout 30 -- bash critic/r3/run.sh chromium 5342 kc1 zoom,pen rel,cure3
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r3/lib.sh
engine=$1; port=$2; tag=$3; groups=$4; labels=$5
node "$REC/tools/serve.mjs" "$DIST" "$port" > "$CR/serve-$tag.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) $engine $tag $groups on $labels"
node "$CR/probe.mjs" "$engine" "$port" "$CR/$tag.json" "$groups" "$labels"
echo "== $(date +%T) done"
