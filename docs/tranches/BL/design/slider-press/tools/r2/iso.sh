#!/usr/bin/env bash
# iso.sh <engine> <out.json> <label> [variants]: serves trees/r2dist on a free port, runs iso.mjs once, and
# stops the server on exit. Run under the guard; a WebKit run under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/r2dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
node "$DIR/tools/r2/iso.mjs" "$1" "$port" "$2" "$3" "${4:-}"
