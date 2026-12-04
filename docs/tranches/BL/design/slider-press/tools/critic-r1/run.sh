#!/usr/bin/env bash
# run.sh <engine> <out.json> <labels> <cells>: serves trees/cdist on a free port with the
# build seat's static server, runs the critic's probe once, and stops the server on exit.
# Run under the guard; a WebKit run under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
engine=$1 out=$2 labels=$3 cells=$4
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/cdist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine start: $labels / $cells"
node "$DIR/tools/critic-r1/probe.mjs" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $engine done"
