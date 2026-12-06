#!/usr/bin/env bash
# run.sh <engine> <port> <tag> <groups> <labels> [gpu]: serves trees/s2-dist on <port>, runs
# tools/r2/probe.mjs, writes readings/r2/<tag>.json and stops the server on exit. Under the guard:
#   guarded --timeout 30 -- bash tools/r2/run.sh chromium 5291 c1 lean,strip rel,h1,handover
#   guarded --exclusive webkit --timeout 30 -- bash tools/r2/run.sh webkit 5292 w1 lean,off rel,cure
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2/lib.sh
engine=$1; port=$2; tag=$3; groups=$4; labels=$5; lane=${6:-}
node "$REC/tools/serve.mjs" "$TREES/s2-dist" "$port" > "$OUTR/serve-$tag.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) $engine $tag $groups on $labels ${lane}"
node "$TOOLS/probe.mjs" "$engine" "$port" "$OUTR/$tag.json" "$groups" "$labels" $lane
echo "== $(date +%T) done"
