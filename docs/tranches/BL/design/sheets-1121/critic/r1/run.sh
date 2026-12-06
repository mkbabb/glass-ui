#!/usr/bin/env bash
# run.sh <engine> <port> <tag> <labels> [groups]: serves trees/k1-dist, runs critic/r1/probe.mjs,
# writes critic/r1/<tag>.json, stops the server on exit. Run under the guard.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
node "$R/tools/serve.mjs" "$R/trees/k1-dist" "$2" > "$R/critic/r1/serve-$3.log" 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true; wait $srv 2>/dev/null || true' EXIT
sleep 1
echo "== $(date +%T) $1 $3 on $4"
cd "$R/trees/k1" && node "$R/critic/r1/probe.mjs" "$1" "$2" "$R/critic/r1/$3.json" "$4" "${5:-lean,leantouch,strip,dlgoff}"
echo "== $(date +%T) done"
