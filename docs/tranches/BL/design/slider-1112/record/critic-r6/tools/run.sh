#!/usr/bin/env bash
# run.sh <engine> <out.json> <labels> <cells>: serves trees/crit6-dist on a free port, runs
# probe5.mjs once (or the round-4 critic's probe4.mjs, unchanged, with PROBE=r4d), and stops
# the server on exit. Run under the guard; a WebKit run under
# --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
engine=$1 out=$2 labels=$3 cells=$4
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/crit6-dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine start: $labels / $cells"
P=$DIR/record/critic-r6/tools/probe6.mjs
[ "${PROBE:-}" = r4d ] && P=$DIR/record/critic-r4/tools/probe4.mjs
cd "$(dirname "$P")"
NODE_PATH=/Users/mkbabb/Programming/glass-ui/node_modules node "$P" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $engine done"
