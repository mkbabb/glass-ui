#!/usr/bin/env bash
# run-crit.sh <engine> <port> <label>...: critic round 1. For each built dist-<label> in
# trees/crit1, serves it on 127.0.0.1:<port>, runs the builder's probe (../probe.mjs, all
# cells) and the critic's (crit-probe.mjs, all cells), and stops the server.
# Run under the guard: guarded [--exclusive webkit] --timeout 40 -- ./run-crit.sh ...
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/crit1" && pwd)"
REC="$HERE/readings"; mkdir -p "$REC"
ENGINE="$1"; PORT="$2"; shift 2
for LABEL in "$@"; do
    [ -f "$TREE/dist-$LABEL/index.html" ] || { echo "build first: dist-$LABEL" >&2; continue; }
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    (cd "$TREE" && node "$HERE/../probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-builder-$LABEL.json" all)
    (cd "$TREE" && node "$HERE/crit-probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-crit-$LABEL.json" all)
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
