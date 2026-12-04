#!/usr/bin/env bash
# run.sh <engine> <out.json> <labels> <cells> [right-out.json]: serves trees/r2dist on a free
# port, runs probe.mjs once (and right.mjs when a fifth argument names its output), and stops
# the server on exit. Run under the guard; a WebKit run under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
engine=$1 out=$2 labels=$3 cells=$4 rightOut=${5:-}
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/r2dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine start: $labels / $cells"
if [ -n "$rightOut" ]; then node "$DIR/tools/r2/right.mjs" "$engine" "$port" "$rightOut" "$labels"; echo "right rc=$?"; fi
node "$DIR/tools/r2/probe.mjs" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $engine done"
