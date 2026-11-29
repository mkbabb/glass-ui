#!/usr/bin/env bash
# film.sh <tree-dir> <port> <engine> <label> <cells> [witness options...]
# One witness run with its own server: serves the tree's built dist-demo on <port>, waits
# for it to answer, runs witness.mjs, and stops the server on exit. The server is a child
# of this script, so the guard that runs the script also cleans it up. Run it whole under
# the guard (WebKit under the exclusive lock):
#   ~/.claude/guard/guarded --exclusive webkit --timeout 30 -- ./film.sh ../trees/green 5643 webkit green motion,wheel
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="$1"; PORT="$2"; ENGINE="$3"; LABEL="$4"; CELLS="$5"; shift 5
"$HERE/serve.sh" "$TREE" "$PORT" > "$HERE/../trees/serve-$PORT.log" 2>&1 &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null || true; rm -f "$HERE/../trees/.serve-$PORT.pid"' EXIT
for _ in $(seq 1 80); do
    curl -sf -o /dev/null "http://127.0.0.1:$PORT/" && break
    sleep 0.5
done
node "$HERE/witness.mjs" --engine "$ENGINE" --port "$PORT" --label "$LABEL" --cells "$CELLS" "$@"
