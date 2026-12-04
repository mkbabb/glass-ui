#!/usr/bin/env bash
# webkit-2.sh: the critic's second WebKit hold: the right-button detail on base and cure, and
# the alt sketch's seam, default thumb and ink. Serves trees/cdist on a free port and stops it
# on exit. Run as: guarded --exclusive webkit --timeout 20 -- webkit-2.sh
set -uo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
R=$DIR/readings/critic-r1
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/cdist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
node "$DIR/tools/critic-r1/right.mjs" webkit "$port" "$R/w-right.json" base,cure
echo "right rc=$?"
node "$DIR/tools/critic-r1/probe.mjs" webkit "$port" "$R/w-alt.json" alt,cure seam,dthumb,ink
echo "alt rc=$?"
