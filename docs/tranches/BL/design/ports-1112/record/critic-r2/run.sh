#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <labels> <cells> [variant]: serves trees/critic-r2-dist
# on <port>, runs probe.mjs once into record/critic-r2/<out-name>.json, stops the server.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
node "$R2/harness/r2/serve.mjs" "$R2/trees/critic-r2-dist" "$2" > "$HERE/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/h4-base/" && break; sleep 0.2; done
node "$HERE/probe.mjs" "$1" "$2" "$HERE/$3.json" "$4" "$5" "${6:-}"
