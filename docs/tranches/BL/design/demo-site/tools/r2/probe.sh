#!/bin/bash
# probe.sh <tree> <port> <engine> <script> <tag>: the built demo of trees/<tree> under a guarded
# preview, one probe run through the guard (WebKit under --exclusive webkit), the preview stopped.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/$1; PORT=$2; ENGINE=$3; SCRIPT=$4; TAG=$5
test -d "$TREE/dist-demo"
NAME=$(basename "$1")
OUT=$LANE/readings/r2/$TAG
mkdir -p "$OUT"
cd "$TREE"
~/.claude/guard/guarded --light --timeout 25 -- npx vite preview --config demo/vite.demo-dist.config.ts --port "$PORT" --strictPort > "$OUT/preview-$NAME-$ENGINE.log" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; wait $PID 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.5; done
EX=(); [ "$ENGINE" = webkit ] && EX=(--exclusive webkit)
CELLS="${CELLS:-}" ~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 20 -- node "$LANE/tools/r2/$SCRIPT" "$ENGINE" "http://localhost:$PORT" "$OUT/$NAME-$ENGINE.json" > "$OUT/$NAME-$ENGINE.log" 2>&1 || echo "exit $?" >> "$OUT/$NAME-$ENGINE.log"
grep -v '^\[guarded\] WARNING' "$OUT/$NAME-$ENGINE.log" | tail -30
