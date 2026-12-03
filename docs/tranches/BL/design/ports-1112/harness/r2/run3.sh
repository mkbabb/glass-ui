#!/usr/bin/env bash
# run3.sh <engine> <port> <out-name> <spec-file> [variant]: serves trees/dist3 on <port>,
# runs probe.mjs once with the spec read from <spec-file> (label:cell,cell;...) into
# record/r2/<out-name>.json, and stops the server.
#   guarded --timeout 40 -- ./run3.sh chromium 4431 c3-h4 specs/h4-all.txt
#   guarded --exclusive webkit --timeout 40 -- ./run3.sh webkit 4432 w3-h4 specs/h4-all.txt
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
REC="$R2/record/r2"; mkdir -p "$REC"
node "$HERE/serve.mjs" "$R2/trees/dist3" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/h4-base/" && break; sleep 0.2; done
node "$HERE/probe.mjs" "$1" "$2" "$REC/$3.json" "$(tr -d '\n' < "$HERE/$4")" "${5:-}"
