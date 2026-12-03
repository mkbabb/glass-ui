#!/usr/bin/env bash
# run-r3.sh <engine> <port> <m1-cells|-> <r2-cells|-> <c2-cells|-> <r3-cells|-> <label>...
# Build round 3: for each built trees/r3/dist-<label>, serves it on 127.0.0.1:<port>, runs
# round 1's probe (../probe.mjs), round 2's (../r2/probe-r2.mjs), the round-2 critic's
# (../critic2/c2-probe.mjs) and this round's (r3-probe.mjs) on the cells named ("-" skips
# one), and stops the server. Readings go to readings/r3/<engine>-<probe>-<label>.json.
# Run under the guard: guarded [--exclusive webkit] --timeout 40 -- ./run-r3.sh ...
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/r3" && pwd)"
REC="$(cd "$HERE/../.." && pwd)/readings/r3"; mkdir -p "$REC"
ENGINE="$1"; PORT="$2"; M1="$3"; R2="$4"; C2="$5"; R3="$6"; shift 6
for LABEL in "$@"; do
    [ -f "$TREE/dist-$LABEL/index.html" ] || { echo "build first: dist-$LABEL" >&2; continue; }
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    [ "$M1" != "-" ] && (cd "$TREE" && node "$HERE/../probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-m1-$LABEL.json" "$M1")
    [ "$R2" != "-" ] && (cd "$TREE" && node "$HERE/../r2/probe-r2.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-r2-$LABEL.json" "$R2")
    [ "$C2" != "-" ] && (cd "$TREE" && node "$HERE/../critic2/c2-probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-c2-$LABEL.json" "$C2")
    [ "$R3" != "-" ] && (cd "$TREE" && node "$HERE/r3-probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-r3-$LABEL.json" "$R3")
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
