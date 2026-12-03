#!/usr/bin/env bash
# run.sh <script.mjs> <args...>: serves trees/dist on a free port, runs one probe script
# with the port as its first argument, and stops the server on exit. Run under the guard:
#   guarded --timeout 20 -- tools/run.sh tools/film.mjs chromium-gpu readings/x.json base defaults
#   guarded --exclusive webkit --timeout 20 -- tools/run.sh tools/film.mjs webkit ...
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
script=$1; shift
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
node "$script" "$port" "$@"
