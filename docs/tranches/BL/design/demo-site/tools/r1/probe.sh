#!/bin/bash
# probe.sh <tree> <port> <engine> <script> <tag>: the built demo under a guarded preview,
# one probe run through the guard (WebKit under --exclusive webkit), the preview stopped.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site
TREE=$LANE/trees/$1; PORT=$2; ENGINE=$3; SCRIPT=$4; TAG=$5
test -d "$TREE/dist-demo"
mkdir -p "$LANE/readings/r1/$TAG"
cd "$TREE"
~/.claude/guard/guarded --light --timeout 30 -- npx vite preview --config demo/vite.demo-dist.config.ts --port "$PORT" --strictPort > "$LANE/readings/r1/$TAG/preview.log" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; wait $PID 2>/dev/null || true' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.5; done
EX=(); [ "$ENGINE" = webkit ] && EX=(--exclusive webkit)
READS="${READS:-}" MARK_CSS="${MARK_CSS:-}" ~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 20 -- node "$LANE/tools/r1/$SCRIPT" "$ENGINE" "http://localhost:$PORT" "$LANE/readings/r1/$TAG/$ENGINE.json" > "$LANE/readings/r1/$TAG/$ENGINE.log" 2>&1 || echo "exit $?" >> "$LANE/readings/r1/$TAG/$ENGINE.log"
grep -v '^\[guarded\] WARNING' "$LANE/readings/r1/$TAG/$ENGINE.log" | tail -40
