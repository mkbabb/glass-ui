#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <spec> [variant]: serves trees/r2-dist on <port>,
# runs probe.mjs once into record/r2/<out-name>.json, stops the server.
#   guarded --timeout 40 -- ./run.sh chromium 4421 c-base "base:floors,chip"
#   guarded --exclusive webkit --timeout 40 -- ./run.sh webkit 4422 w-base "base:floors"
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
REC="$R2/record/r2"; mkdir -p "$REC"
node "$HERE/serve.mjs" "$R2/trees/r2-dist" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/base/" && break; sleep 0.2; done
node "$HERE/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "${5:-}"
