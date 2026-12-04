#!/usr/bin/env bash
# webkit-hold.sh: the hold in WebKit on base and cure (the round 2 seat's right and ctrl cells,
# and its right.mjs, which reads the hold 0, 500 and 2000 ms after a right press's release and
# after a left click). One server on a free port, stopped on exit. Run under
# guarded --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
R=$DIR/readings/critic-r2
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/c2dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
node "$DIR/tools/r2/right.mjs" webkit "$port" "$R/w-right.json" base,cure
node "$DIR/tools/r2/probe.mjs" webkit "$port" "$R/w-hold.json" base,cure right,ctrl,seam
