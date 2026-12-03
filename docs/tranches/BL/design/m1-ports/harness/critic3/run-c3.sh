#!/usr/bin/env bash
# run-c3.sh <engine> <port> <r2-cells|-> <r3-cells|-> <c3-cells|-> <label>...
# Round 3's critic: for each trees/c3/dist-<label>, serves it on 127.0.0.1:<port>, runs round
# 2's probe (../r2/probe-r2.mjs), round 3's (../r3/r3-probe.mjs) and this seat's
# (c3-probe.mjs) on the cells named ("-" skips one), and stops the server.
# Readings go to critic3/readings/<engine>-<probe>-<label>.json.
# Run under the guard: guarded [--exclusive webkit] --timeout 30 -- ./run-c3.sh ...
set -uo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports/harness
TREE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports/trees/c3
REC=$H/critic3/readings
ENGINE="$1"; PORT="$2"; R2="$3"; R3="$4"; C3="$5"; shift 5
for LABEL in "$@"; do
    [ -f "$TREE/dist-$LABEL/index.html" ] || { echo "build first: dist-$LABEL" >&2; continue; }
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt")) $(date +%H:%M:%S)"
    [ "$R2" != "-" ] && (cd "$TREE" && node "$H/r2/probe-r2.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-r2-$LABEL.json" "$R2")
    [ "$R3" != "-" ] && (cd "$TREE" && node "$H/r3/r3-probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-r3-$LABEL.json" "$R3")
    [ "$C3" != "-" ] && (cd "$TREE" && node "$H/critic3/c3-probe.mjs" "$ENGINE" "$PORT" "$REC/$ENGINE-c3-$LABEL.json" "$C3")
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
    echo "== $ENGINE $LABEL done $(date +%H:%M:%S)"
done
