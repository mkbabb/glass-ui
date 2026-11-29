#!/usr/bin/env bash
# run.sh <engine> <port> <cells> <label>...: for each built tree dist-<label>, serves it on
# <port>, runs probe.mjs in <engine> into record/<engine>-<label>.json, stops the server.
# TREE=<dir> serves a tree other than trees/head; PROBE=probe2.mjs runs the second probe,
# OUTP=<prefix> prefixes the record's name.
# Run under the guard (one browser run):
#   guarded --timeout 30 -- ./run.sh chromium 4311 all base r46
#   guarded --exclusive webkit --timeout 30 -- ./run.sh webkit 4312 all base r46
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$HERE/../record"
ENGINE="$1"; PORT="$2"; CELLS="$3"; shift 3
cd "$HERE"
for LABEL in "$@"; do
    ./serve.sh "$LABEL" "$PORT" > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL"
    node "$HERE/${PROBE:-probe.mjs}" "$ENGINE" "$PORT" "$REC/${OUTP:-}$ENGINE-$LABEL.json" "$CELLS"
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
