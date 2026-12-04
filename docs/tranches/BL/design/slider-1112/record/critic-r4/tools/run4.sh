#!/usr/bin/env bash
# run4.sh <engine> <out.json> <labels> <cells>: serves trees/crit4-dist on a free port, runs the
# critic's round-4 probe once, and stops the server on exit. Run under the guard; a WebKit run
# under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
W=$DIR/record/critic-r4/tools
engine=$1 out=$2 labels=$3 cells=$4
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/crit4-dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine start: $labels / $cells"
cd "$W"
NODE_PATH=/Users/mkbabb/Programming/glass-ui/node_modules node "$W/probe4.mjs" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $engine done"
