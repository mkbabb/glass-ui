#!/usr/bin/env bash
# run.sh <engine> <port> <out-name> <labels> <cells>: serves trees/dist-r3 on <port>, runs
# probe.mjs once into record/r3/<out-name>.json (one line per cell in <out-name>.log),
# and stops the server. Run under the guard:
#   guarded --timeout 30 -- ./run.sh chromium 4531 c-all h4-base,rc3-ord3 punch,chip-pick
#   guarded --exclusive webkit --timeout 40 -- ./run.sh webkit 4532 w-all ...
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
REC="$R2/record/r3"; mkdir -p "$REC"
node "$R2/harness/r2/serve.mjs" "$R2/trees/dist-r3" "$2" > "$REC/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/h4-base/" && break; sleep 0.2; done
node "$HERE/probe.mjs" "$1" "$2" "$REC/$3.json" "$4" "$5" | tee "$REC/$3.log"
