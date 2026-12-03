#!/usr/bin/env bash
# run-wk2.sh: round 2's second WebKit run, after the first: round 1's pager cell with the
# lift's click given a pointer's detail, and the field cell with its keyboard focus, on the
# base and the cure, into readings/r2/webkit2-*.json.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)/readings/r2"
TREE="$(cd "$HERE/../../trees/r2" && pwd)"
for LABEL in base cure; do
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-$LABEL" --host 127.0.0.1 --port 4533 --strictPort) > "$REC/serve-webkit2-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:4533/" && break; sleep 0.2; done
    echo "== webkit $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    (cd "$TREE" && node "$HERE/../probe.mjs" webkit 4533 "$REC/webkit2-m1-$LABEL.json" pager)
    (cd "$TREE" && node "$HERE/probe-r2.mjs" webkit 4533 "$REC/webkit2-r2-$LABEL.json" field)
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null || true
    trap - EXIT
done
