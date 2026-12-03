#!/usr/bin/env bash
# run-r2.sh <engine> <port> <m1-cells|-> <r2-cells|-> <label>...: round 2. For each built
# trees/r2/dist-<label>, serves it on 127.0.0.1:<port>, runs round 1's probe (../probe.mjs)
# and round 2's (probe-r2.mjs) on the cells named ("-" skips a probe), and stops the server.
# Run under the guard: guarded [--exclusive webkit] --timeout 40 -- ./run-r2.sh ...
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/r2" && pwd)"
REC="$(cd "$HERE/../.." && pwd)/readings/r2"; mkdir -p "$REC"
ENGINE="$1"; PORT="$2"; M1CELLS="$3"; R2CELLS="$4"; shift 4
for LABEL in "$@"; do
    [ -f "$TREE/dist-$LABEL/index.html" ] || { echo "build first: dist-$LABEL" >&2; continue; }
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    [ "$M1CELLS" != "-" ] && (cd "$TREE" && node "$HERE/../probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-m1-$LABEL.json" "$M1CELLS")
    [ "$R2CELLS" != "-" ] && (cd "$TREE" && node "$HERE/probe-r2.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-r2-$LABEL.json" "$R2CELLS")
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
