#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <labels> [cells]: serves trees/dist on <port>, runs
# probe.mjs once into readings/<out-name>.json, stops the server.
#   guarded --timeout 30 -- ./run.sh chromium 4471 c-all base,cure
#   guarded --exclusive webkit --timeout 30 -- ./run.sh webkit 4472 w-all base,cure
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
PR="$(cd "$HERE/.." && pwd)"
REC="$PR/readings"; mkdir -p "$REC"
node "$HERE/serve.mjs" "$PR/trees/dist" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
node "$HERE/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "${5:-}"
