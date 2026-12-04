#!/usr/bin/env bash
# run.sh <engine> <out.json> <labels> <cells>: serves trees/r4-dist on a free port, runs the
# critic's round-3 probe (record/critic-r3/tools/probe.mjs, unchanged) once, and stops the
# server on exit. Labels: h20, c20, f20 (release/11.2.0 at 1520836d4: the head, round 3's
# cure, round 4's cure); b12, c12, f12 (release/11.1.2 at 7d760cd54: the head, round 3's
# cure, round 4's cure). Run under the guard; a WebKit run under --exclusive webkit.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$DIR/record/critic-r3/tools/probe.mjs
engine=$1 out=$2 labels=$3 cells=$4
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/r4-dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
echo "$(date '+%F %T') $engine start: $labels / $cells"
cd "$(dirname "$P")"
NODE_PATH=/Users/mkbabb/Programming/glass-ui/node_modules node "$P" "$engine" "$port" "$out" "$labels" "$cells"
echo "$(date '+%F %T') $engine done"
