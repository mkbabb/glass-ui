#!/usr/bin/env bash
# run-c2.sh <engine> <port> <m1-cells|-> <r2-cells|-> <crit-cells|-> <c2-cells|-> <label>...
# Critic round 2: for each built trees/c2/dist-<label>, serves it on 127.0.0.1:<port>, runs
# the builder's two probes (../probe.mjs, ../r2/probe-r2.mjs), critic round 1's
# (../critic/crit-probe.mjs) and this round's (c2-probe.mjs) on the cells named ("-" skips
# one), and stops the server. Readings go to readings/c2-<engine>-<probe>-<label>.json.
# Run under the guard: guarded [--exclusive webkit] --timeout 40 -- ./run-c2.sh ...
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/c2" && pwd)"
REC="$HERE/readings"; mkdir -p "$REC"
ENGINE="$1"; PORT="$2"; M1="$3"; R2="$4"; CR="$5"; C2="$6"; shift 6
for LABEL in "$@"; do
    [ -f "$TREE/dist-$LABEL/index.html" ] || { echo "build first: dist-$LABEL" >&2; continue; }
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$REC/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    [ "$M1" != "-" ] && (cd "$TREE" && node "$HERE/../probe.mjs" "$ENGINE" "$PORT" "$REC/c2-$ENGINE-m1-$LABEL.json" "$M1")
    [ "$R2" != "-" ] && (cd "$TREE" && node "$HERE/../r2/probe-r2.mjs" "$ENGINE" "$PORT" "$REC/c2-$ENGINE-r2-$LABEL.json" "$R2")
    [ "$CR" != "-" ] && (cd "$TREE" && node "$HERE/../critic/crit-probe.mjs" "$ENGINE" "$PORT" "$REC/c2-$ENGINE-crit-$LABEL.json" "$CR")
    [ "$C2" != "-" ] && (cd "$TREE" && node "$HERE/c2-probe.mjs" "$ENGINE" "$PORT" "$REC/c2-$ENGINE-c2-$LABEL.json" "$C2")
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
