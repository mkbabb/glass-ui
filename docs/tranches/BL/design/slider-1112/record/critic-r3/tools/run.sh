#!/usr/bin/env bash
# run.sh <probe: r1|r3> <engine> <out.json> <labels> <cells>: serves trees/crit3-dist on a free
# port, runs one probe once (r1 = the lane's round-1 probe, tools/probe.mjs; r3 = this
# critic's probe), and stops the server on exit. Run under the guard.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
which=$1 engine=$2 out=$3 labels=$4 cells=$5
case "$which" in r1) P=$DIR/tools/probe.mjs ;; r3) P=$DIR/record/critic-r3/tools/probe.mjs ;; *) exit 9 ;; esac
port=$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')
node "$DIR/tools/serve.mjs" "$DIR/trees/crit3-dist" "$port" > /dev/null 2>&1 &
srv=$!
trap 'kill $srv 2>/dev/null || true' EXIT
sleep 0.5
cd "$(dirname "$P")"
NODE_PATH=/Users/mkbabb/Programming/glass-ui/node_modules node "$P" "$engine" "$port" "$out" "$labels" "$cells"
