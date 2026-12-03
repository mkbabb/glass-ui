#!/usr/bin/env bash
# run-ind.sh <port> <label>: serves trees/r2-dist, runs ind-trace.mjs once, stops the server.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../../.." && pwd)"
node "$HERE/../serve.mjs" "$R2/trees/r2-dist" "$1" > /dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$1/$2/" && break; sleep 0.2; done
node "$HERE/ind-trace.mjs" "$1" "$2"
