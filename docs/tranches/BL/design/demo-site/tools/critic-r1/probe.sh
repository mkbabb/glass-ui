#!/bin/bash
# probe.sh <tree> <port> <engine> <script> <tag>: a guarded vite preview of the tree's built demo,
# one probe run through the guard (WebKit under --exclusive webkit), the preview stopped on exit.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/critic-r1/$1; PORT=$2; ENGINE=$3; SCRIPT=$4; TAG=$5
test -d "$TREE/dist-demo"
OUT=$LANE/readings/critic-r1/$TAG
mkdir -p "$OUT"
cd "$TREE"
~/.claude/guard/guarded --light --timeout 25 -- npx vite preview --config demo/vite.demo-dist.config.ts --port "$PORT" --strictPort > "$OUT/preview-$1-$ENGINE.log" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; wait $PID 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.5; done
EX=(); [ "$ENGINE" = webkit ] && EX=(--exclusive webkit)
CELLS="${CELLS:-}" MARK_CSS="${MARK_CSS:-}" ~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 20 -- node "$LANE/tools/critic-r1/$SCRIPT" "$ENGINE" "http://localhost:$PORT" "$OUT/$1-$ENGINE.json" > "$OUT/$1-$ENGINE.log" 2>&1 || echo "exit $?" >> "$OUT/$1-$ENGINE.log"
grep -v '^\[guarded\] WARNING' "$OUT/$1-$ENGINE.log" | tail -20
