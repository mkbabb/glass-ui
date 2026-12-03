#!/usr/bin/env bash
# diag.sh <engine> <port> <label> [script]: serves trees/dist-r3 and runs diag.mjs (or the
# script named, e.g. diag2.mjs) on <label> into
# record/r3/rim-<script>-<engine>-<label>.json, then stops the server. Run under the guard.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../../.." && pwd)"
node "$R2/harness/r2/serve.mjs" "$R2/trees/dist-r3" "$2" > "$R2/record/r3/serve-diag-$1.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/$3/" && break; sleep 0.2; done
S="${4:-diag.mjs}"
node "$HERE/$S" "$1" "$2" "$3" "$R2/record/r3/rim-${S%.mjs}-$1-$3.json"
