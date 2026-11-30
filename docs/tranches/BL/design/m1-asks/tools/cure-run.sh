#!/usr/bin/env bash
# cure-run.sh <engine> <out.json> [tree]: serve one tree's witness page (the cure by
# default) and read it with witness.mjs; the server stops on exit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
ENGINE="$1"
OUT="$2"
TREE="${3:-r1-work}"
PORT="${PORT:-5196}"
pid=""
trap '[ -n "$pid" ] && kill "$pid" 2>/dev/null || true; wait 2>/dev/null || true' EXIT
"$HERE/harness/serve.sh" "$DIR/trees/$TREE" "$PORT" > "$DIR/readings/serve-$TREE-$ENGINE.log" 2>&1 &
pid=$!
for i in $(seq 1 60); do curl -sf -o /dev/null "http://127.0.0.1:$PORT/witness/m1.html" && break; sleep 0.5; done
node "$HERE/witness.mjs" "$ENGINE" "$OUT" "cure=http://127.0.0.1:$PORT"
