#!/usr/bin/env bash
# run.sh <engine> <script> <out.json> <labels> [cells]: serves trees/c2dist on a free port with
# the build seat's static server, runs one probe script (the critic's crit.mjs or the build
# seat's round 2 probe.mjs) once, and stops the server on exit. Run under the guard; a WebKit
# run under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
engine=$1 script=$2 out=$3 labels=$4 cells=${5:-}
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/c2dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine $script start: $labels ${cells}"
if [ -n "$cells" ]; then node "$script" "$engine" "$port" "$out" "$labels" "$cells"; else node "$script" "$engine" "$port" "$out" "$labels"; fi
echo "$(date '+%F %T') $engine done"
