#!/usr/bin/env bash
# run-c1.sh <engine> <port> <probe> <cells> <label>...: for each critic build
# trees/critic-r1/dist-<label>, serves it with vite preview, runs <probe> (harness/probe.mjs
# or this folder's probe-c1.mjs) into <engine>-<probe>-<label>.json here, and stops the
# server. One browser run; launch it under the guard:
#   guarded --timeout 30 -- ./run-c1.sh chromium 4392 probe all c1tip c1e5
#   guarded --exclusive webkit --timeout 30 -- ./run-c1.sh webkit 4391 probe all c1tip
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$(cd "$HERE/../../trees/critic-r1"; pwd)"
ENGINE="$1"; PORT="$2"; PROBE="$3"; CELLS="$4"; shift 4
case "$PROBE" in
    probe) SCRIPT="$HERE/../../harness/probe.mjs" ;;
    probe-c1) SCRIPT="$HERE/probe-c1.mjs" ;;
    *) echo "probe: probe | probe-c1" >&2; exit 2 ;;
esac
for LABEL in "$@"; do
    (cd "$TREE" && exec node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts \
        --outDir "dist-$LABEL" --host 127.0.0.1 --port "$PORT" --strictPort) > "$HERE/serve-$ENGINE-$LABEL.log" 2>&1 &
    SRV=$!
    trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null' EXIT
    for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.2; done
    echo "== $ENGINE $PROBE $LABEL ($(cat "$TREE/dist-$LABEL/REF.txt"))"
    node "$SCRIPT" "$ENGINE" "$PORT" "$HERE/$ENGINE-$PROBE-$LABEL.json" "$CELLS"
    kill $SRV 2>/dev/null; wait $SRV 2>/dev/null
    trap - EXIT
done
