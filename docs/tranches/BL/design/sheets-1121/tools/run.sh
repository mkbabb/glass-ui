#!/usr/bin/env bash
# run.sh <engine> <port> <tag> <groups> <labels> [gpu]: serves trees/s1-dist on <port>, runs
# tools/probe.mjs, writes readings/<tag>.json and stops the server on exit. Run under the guard:
#   guarded --timeout 30 -- bash tools/run.sh chromium 5191 c1 wheel,armed rel,wheel,armed
#   guarded --exclusive webkit --timeout 30 -- bash tools/run.sh webkit 5192 w1 ...
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/lib.sh
engine=$1; port=$2; tag=$3; groups=$4; labels=$5; lane=${6:-}
node "$REC/tools/serve.mjs" "$TREES/s1-dist" "$port" > "$REC/readings/serve-$tag.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) $engine $tag $groups on $labels ${lane}"
node "$REC/tools/probe.mjs" "$engine" "$port" "$REC/readings/$tag.json" "$groups" "$labels" $lane
echo "== $(date +%T) done"
