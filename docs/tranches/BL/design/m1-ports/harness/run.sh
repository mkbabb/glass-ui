#!/usr/bin/env bash
# run.sh <engine> <port> <cells> <label>...: for each built tree dist-<label>, serves it on
# 127.0.0.1:<port> with vite preview, runs probe.mjs in <engine> into
# readings/<engine>-<label>.json, and stops the server.
# Run under the guard (one browser run):
#   guarded --timeout 30 -- ./run.sh chromium 4421 all base am all
#   guarded --exclusive webkit --timeout 30 -- ./run.sh webkit 4422 all base am all
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../trees/base" && pwd)"
REC="$(cd "$HERE/../readings" && pwd)"
ENGINE="$1"; PORT="$2"; CELLS="$3"; shift 3
for LABEL in "$@"; do
    [ -f "$TREE/dist-$LABEL/index.html" ] || { echo "build first: dist-$LABEL" >&2; continue; }
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    (cd "$TREE" && node "$HERE/probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-$LABEL.json" "$CELLS")
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
