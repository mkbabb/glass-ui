#!/usr/bin/env bash
# run.sh <engine> <out.json> <labels> <cells>: serves trees/dist on a free port, runs the
# probe once in one engine, and stops the server on exit. Run under the guard:
#   guarded --timeout 20 -- tools/run.sh chromium record/x.json base20 swipe,tap
#   guarded --exclusive webkit --timeout 20 -- tools/run.sh webkit ...
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
engine=$1 out=$2 labels=$3 cells=$4
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
node "$DIR/tools/probe.mjs" "$engine" "$port" "$out" "$labels" "$cells"
