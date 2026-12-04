#!/usr/bin/env bash
# run-r3probe.sh <engine> <out.json> <labels> <cells>: the round-3 critic's probe
# (record/critic-r3/tools/probe.mjs, unchanged) on the round-4 critic's builds in
# trees/crit4-dist; the server stops on exit. Run under the guard.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$DIR/record/critic-r3/tools/probe.mjs
engine=$1 out=$2 labels=$3 cells=$4
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/crit4-dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine start: $labels / $cells"
cd "$(dirname "$P")"
NODE_PATH=/Users/mkbabb/Programming/glass-ui/node_modules node "$P" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $engine done"
